import { spawnSync } from "node:child_process";
import {
  loadWorkspaces,
  resolveNpm,
  rootDir,
  topoSort,
} from "./lib/workspaces.mjs";

const args = new Set(process.argv.slice(2));
const publishableOnly = args.has("--publishable");

const npm = resolveNpm();
const workspaces = loadWorkspaces().filter(
  (workspace) => !publishableOnly || workspace.publishable,
);
const ordered = topoSort(workspaces);

let built = 0;
let skipped = 0;

for (const workspace of ordered) {
  if (!workspace.pkg.scripts?.build) {
    skipped++;
    continue;
  }

  console.log(`\n[build] ${workspace.name} (${workspace.dir})`);

  const result = spawnSync(
    npm.command,
    [...npm.prefix, "run", "build", "--workspace", workspace.name],
    { cwd: rootDir, stdio: "inherit", shell: npm.shell },
  );

  if (result.status !== 0) {
    console.error(`\n[build] failed: ${workspace.name}`);
    process.exit(result.status ?? 1);
  }

  built++;
}

console.log(
  `\n[build] ${built} package(s) built, ${skipped} without a build script.`,
);
