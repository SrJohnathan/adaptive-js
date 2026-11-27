import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";
import {
  loadWorkspaces,
  matchesPackage,
  resolveNpm,
  rootDir,
  topoSort,
} from "./lib/workspaces.mjs";

const npm = resolveNpm();
const node = process.execPath;
const args = process.argv.slice(2);

const has = (flag) => args.includes(flag);
const option = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

const dryRun = has("--dry-run");
const skipBuild = has("--skip-build");
const skipChecks = has("--skip-checks");
const skipExisting = has("--skip-existing");
const assumeYes = has("--yes") || has("-y");
const tag = option("--tag") ?? "latest";
const otp = option("--otp");
const only = (option("--only") ?? "")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(tag)) {
  console.error(`[release] invalid dist-tag: ${tag}`);
  process.exit(1);
}

function run(command, commandArgs, label, options = {}) {
  console.log(`\n[release] ${label}`);
  const result = spawnSync(command, commandArgs, {
    cwd: rootDir,
    stdio: "inherit",
    ...options,
  });

  if (result.status !== 0) {
    console.error(`[release] failed: ${label}`);
    process.exit(result.status ?? 1);
  }
}

async function registryVersions(name) {
  const response = await fetch(
    `https://registry.npmjs.org/${encodeURIComponent(name)}`,
    { headers: { accept: "application/json" } },
  );

  if (response.status === 404) return new Set();
  if (!response.ok) {
    throw new Error(`registry returned ${response.status}`);
  }

  const body = await response.json();
  return new Set(Object.keys(body.versions ?? {}));
}

async function confirm(packages) {
  if (dryRun || assumeYes) {
    console.log(
      `\n[release] ${dryRun ? "dry run" : "publishing"} ${packages.length} package(s) with dist-tag "${tag}":`,
    );
    for (const workspace of packages) {
      console.log(`  ${workspace.name}@${workspace.pkg.version}`);
    }
    return;
  }

  if (!process.stdin.isTTY) {
    console.error(
      "[release] refusing to publish without a TTY. Re-run with --yes in CI.",
    );
    process.exit(1);
  }

  console.log(
    `\n[release] about to publish ${packages.length} package(s) with dist-tag "${tag}":`,
  );
  for (const workspace of packages) {
    console.log(`  ${workspace.name}@${workspace.pkg.version}`);
  }

  const prompt = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const answer = await prompt.question("\nContinue? [y/N] ");
  prompt.close();

  if (!/^y(es)?$/i.test(answer.trim())) {
    console.log("[release] aborted.");
    process.exit(1);
  }
}

const publishable = loadWorkspaces().filter(
  (workspace) => workspace.publishable,
);

let selected = topoSort(publishable);
if (only.length > 0) {
  const unknown = only.filter(
    (query) => !publishable.some((workspace) => matchesPackage(workspace, query)),
  );

  if (unknown.length > 0) {
    console.error(`[release] unknown package(s): ${unknown.join(", ")}`);
    process.exit(1);
  }

  selected = selected.filter((workspace) =>
    only.some((query) => matchesPackage(workspace, query)),
  );
}

if (selected.length === 0) {
  console.error("[release] no packages selected.");
  process.exit(1);
}

if (!dryRun) {
  const whoami = spawnSync(npm.command, [...npm.prefix, "whoami"], {
    cwd: rootDir,
    encoding: "utf8",
    shell: npm.shell,
  });

  if (whoami.status !== 0) {
    console.error(
      "[release] not logged in to npm. Run `npm login` first (or use --dry-run).",
    );
    process.exit(1);
  }

  console.log(`[release] npm user: ${whoami.stdout.trim()}`);
}

if (!skipChecks) {
  run(
    node,
    ["scripts/check-packages.mjs", "--allow-missing-dist"],
    "checking package metadata",
  );
}

if (!skipBuild) {
  run(
    node,
    ["scripts/build-workspaces.mjs", "--publishable"],
    "building publishable packages",
  );
}

if (!skipChecks) {
  run(node, ["scripts/check-packages.mjs"], "validating built packages");
}

const toPublish = [];

for (const workspace of selected) {
  const { name, version } = workspace.pkg;
  let versions;

  try {
    versions = await registryVersions(name);
  } catch (error) {
    console.warn(
      `[release] could not reach the npm registry for ${name}: ${error.message}`,
    );
    toPublish.push(workspace);
    continue;
  }

  if (versions.has(version)) {
    if (skipExisting) {
      console.log(`[release] skipping ${name}@${version} (already published)`);
      continue;
    }

    console.error(
      `[release] ${name}@${version} is already published. Bump the version or pass --skip-existing.`,
    );
    process.exit(1);
  }

  toPublish.push(workspace);
}

if (toPublish.length === 0) {
  console.log("[release] nothing to publish.");
  process.exit(0);
}

await confirm(toPublish);

for (const workspace of toPublish) {
  const publishArgs = [
    "publish",
    "--workspace",
    workspace.name,
    "--access",
    "public",
    "--tag",
    tag,
  ];

  if (dryRun) publishArgs.push("--dry-run");
  if (otp) publishArgs.push("--otp", otp);

  run(
    npm.command,
    [...npm.prefix, ...publishArgs],
    `publishing ${workspace.name}@${workspace.pkg.version}${dryRun ? " (dry run)" : ""}`,
    { shell: npm.shell },
  );
}

console.log(
  `\n[release] ${dryRun ? "dry run finished" : "published"} ${toPublish.length} package(s).`,
);
