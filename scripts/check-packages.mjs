import fs from "node:fs";
import path from "node:path";
import { loadWorkspaces, rootDir } from "./lib/workspaces.mjs";

const allowMissingDist = process.argv.includes("--allow-missing-dist");
const errors = [];
const warnings = [];

const workspaces = loadWorkspaces();
const publishable = workspaces.filter((workspace) => workspace.publishable);
const byName = new Map(workspaces.map((workspace) => [workspace.name, workspace]));

const REQUIRED_FIELDS = [
  "name",
  "version",
  "description",
  "license",
  "author",
  "repository",
  "homepage",
  "bugs",
  "engines",
  "files",
];

const BUILTINS = new Set([
  "assert",
  "buffer",
  "child_process",
  "cluster",
  "crypto",
  "dgram",
  "dns",
  "events",
  "fs",
  "http",
  "http2",
  "https",
  "module",
  "net",
  "os",
  "path",
  "perf_hooks",
  "process",
  "querystring",
  "readline",
  "stream",
  "string_decoder",
  "timers",
  "tls",
  "tty",
  "url",
  "util",
  "v8",
  "vm",
  "worker_threads",
  "zlib",
]);

function exists(workspace, relative) {
  return fs.existsSync(path.join(workspace.absDir, relative));
}

function collectExportTargets(value, targets = []) {
  if (typeof value === "string") {
    targets.push(value);
    return targets;
  }

  if (value && typeof value === "object") {
    for (const nested of Object.values(value)) {
      collectExportTargets(nested, targets);
    }
  }

  return targets;
}

function walkFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", "dist-test", ".adaptivejs"].includes(entry.name)) {
      continue;
    }

    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(target, files);
    else if (/\.(ts|tsx|mts|mjs|js|jsx)$/.test(entry.name)) files.push(target);
  }

  return files;
}

function bareImportName(specifier) {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("#") ||
    specifier.startsWith("node:") ||
    specifier.includes("${")
  ) {
    return null;
  }

  const name = specifier.startsWith("@")
    ? specifier.split("/").slice(0, 2).join("/")
    : specifier.split("/")[0];

  return BUILTINS.has(name) ? null : name;
}

function usedRuntimeDependencies(workspace) {
  const roots = [];
  if (fs.existsSync(path.join(workspace.absDir, "src"))) {
    roots.push(path.join(workspace.absDir, "src"));
  }
  const entry = path.join(workspace.absDir, "index.mjs");
  if (fs.existsSync(entry)) roots.push(entry);

  const used = new Set();

  for (const file of roots.flatMap((root) =>
    fs.statSync(root).isDirectory() ? walkFiles(root) : [root],
  )) {
    const source = fs.readFileSync(file, "utf8");

    for (const match of source.matchAll(
      /(?:^|\n)\s*(?:import|export)\s+(type\s+)?(?:[^"'`]*?\s+from\s+)?["']([^"']+)["']/g,
    )) {
      if (match[1]) continue;
      const name = bareImportName(match[2]);
      if (name) used.add(name);
    }

    for (const match of source.matchAll(
      /(?:^|[^\w.])import\s*\(\s*["']([^"']+)["']\s*\)/g,
    )) {
      const name = bareImportName(match[1]);
      if (name) used.add(name);
    }
  }

  return used;
}

for (const workspace of publishable) {
  const pkg = workspace.pkg;
  const label = pkg.name ?? workspace.dir;

  for (const field of REQUIRED_FIELDS) {
    if (!pkg[field]) errors.push(`${label}: missing "${field}"`);
  }

  if (pkg.private === true) {
    errors.push(`${label}: package is private and cannot be published`);
  }

  if (pkg.publishConfig?.access !== "public") {
    errors.push(`${label}: publishConfig.access must be "public"`);
  }

  if (!Array.isArray(pkg.files) || pkg.files.length === 0) {
    errors.push(`${label}: "files" must be a non-empty whitelist`);
  } else {
    for (const entry of pkg.files) {
      if (allowMissingDist && entry === "dist") continue;
      if (!exists(workspace, entry)) {
        errors.push(`${label}: files entry "${entry}" does not exist`);
      }
    }
  }

  const usesTsc = /\btsc\b/.test(pkg.scripts?.build ?? "");
  if (usesTsc && !pkg.files?.includes("dist")) {
    errors.push(`${label}: "files" must include "dist"`);
  }

  if (!fs.existsSync(path.join(workspace.absDir, "README.md"))) {
    warnings.push(`${label}: no README.md`);
  }

  if (!fs.existsSync(path.join(workspace.absDir, "LICENSE"))) {
    warnings.push(`${label}: no LICENSE file`);
  }

  const targets = new Set();
  if (pkg.main) targets.add(pkg.main);
  if (pkg.types) targets.add(pkg.types);
  for (const bin of Object.values(pkg.bin ?? {})) targets.add(bin);
  for (const target of collectExportTargets(pkg.exports ?? {})) targets.add(target);

  for (const target of targets) {
    if (!exists(workspace, target)) {
      const message = `${label}: entry "${target}" not found`;
      if (allowMissingDist) warnings.push(`${message} (build not run yet)`);
      else errors.push(message);
    }
  }

  for (const field of ["dependencies", "peerDependencies", "optionalDependencies"]) {
    for (const [dependency, range] of Object.entries(pkg[field] ?? {})) {
      const target = byName.get(dependency);
      if (!target) continue;

      if (!target.publishable) {
        errors.push(
          `${label}: ${field}.${dependency} points to a private workspace`,
        );
      }

      if (/^(file|link|workspace|portal):/.test(range)) {
        errors.push(
          `${label}: ${field}.${dependency} uses "${range}"; npm needs a version range`,
        );
        continue;
      }

      if (field === "dependencies" && range !== target.pkg.version) {
        warnings.push(
          `${label}: ${field}.${dependency} is "${range}" but workspace version is ${target.pkg.version}`,
        );
      }
    }
  }

  const declared = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
    ...Object.keys(pkg.optionalDependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
  ]);

  for (const dependency of usedRuntimeDependencies(workspace)) {
    if (!declared.has(dependency)) {
      warnings.push(
        `${label}: imports "${dependency}" but does not declare it`,
      );
    } else if (
      !pkg.dependencies?.[dependency] &&
      !pkg.peerDependencies?.[dependency] &&
      !pkg.optionalDependencies?.[dependency]
    ) {
      warnings.push(
        `${label}: imports "${dependency}" but it is only in devDependencies`,
      );
    }
  }

  if (pkg.repository && typeof pkg.repository === "object") {
    if (!pkg.repository.url) errors.push(`${label}: repository.url is missing`);
    if (pkg.repository.directory !== workspace.dir) {
      warnings.push(
        `${label}: repository.directory is "${pkg.repository.directory}" but workspace is "${workspace.dir}"`,
      );
    }
  }

  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version ?? "")) {
    errors.push(`${label}: version "${pkg.version}" is not valid semver`);
  }
}

const scaffold = publishable.find(
  (workspace) => workspace.name === "@adaptive-js/create-adaptive-app",
);

if (scaffold) {
  const source = fs.readFileSync(path.join(scaffold.absDir, "index.mjs"), "utf8");
  const versions = [
    ["ADAPTER_VERSION", "@adaptive-js/adapter"],
    ["WEB_VERSION", "@adaptive-js/web"],
    ["CI_VERSION", "@adaptive-js/ci"],
    ["SHARED_VERSION", "@adaptive-js/shared"],
    ["EXT_COMPONENTS_VERSION", "@adaptive-js/components"],
    ["EXT_AUTH_VERSION", "@adaptive-js/extension-auth"],
    ["EXT_SECURITY_VERSION", "@adaptive-js/extension-security"],
    ["EXT_I18N_VERSION", "@adaptive-js/extension-i18n"],
    ["EXT_ICONS_VERSION", "@adaptive-js/extension-lucide-animation-icons"],
  ];

  for (const [constant, packageName] of versions) {
    const match = source.match(new RegExp(`const ${constant} = "([^"]+)"`));
    const target = byName.get(packageName);

    if (!match) {
      errors.push(
        `${scaffold.name}: expected "const ${constant} = \\"...\\"" in index.mjs`,
      );
    } else if (target && match[1] !== target.pkg.version) {
      errors.push(
        `${scaffold.name}: ${constant} is "${match[1]}" but ${packageName} is ${target.pkg.version}`,
      );
    }
  }
}

console.log(`[check] ${publishable.length} publishable package(s)`);

for (const warning of warnings) console.log(`[check] warning: ${warning}`);
for (const error of errors) console.error(`[check] error: ${error}`);

if (errors.length > 0) {
  console.error(`\n[check] ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}

console.log(`[check] ok (${warnings.length} warning(s)).`);
