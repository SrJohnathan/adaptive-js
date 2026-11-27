import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const rootDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/**
 * Resolves how to invoke npm without relying on `.cmd` shims. This keeps the
 * scripts portable and avoids Node's shell-quoting deprecation on Windows.
 */
export function resolveNpm() {
  const execPath = process.env.npm_execpath;

  if (execPath && fs.existsSync(execPath)) {
    return { command: process.execPath, prefix: [execPath], shell: false };
  }

  const bundled = path.join(
    path.dirname(process.execPath),
    "node_modules",
    "npm",
    "bin",
    "npm-cli.js",
  );

  if (fs.existsSync(bundled)) {
    return { command: process.execPath, prefix: [bundled], shell: false };
  }

  return {
    command: "npm",
    prefix: [],
    shell: process.platform === "win32",
  };
}

/**
 * Expands the `workspaces` globs from the root package.json.
 * The monorepo only uses `dir/*` and literal directories, so this stays small
 * and dependency-free.
 */
function expandPattern(pattern) {
  const wildcard = pattern.indexOf("*");

  if (wildcard === -1) {
    const dir = path.join(rootDir, pattern);
    return fs.existsSync(path.join(dir, "package.json")) ? [pattern] : [];
  }

  const base = pattern.slice(0, wildcard).replace(/\/+$/, "");
  const suffix = pattern.slice(wildcard + 1).replace(/^\/+/, "");
  const baseDir = path.join(rootDir, base);

  if (!fs.existsSync(baseDir)) return [];

  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.posix.join(base, entry.name, suffix))
    .filter((dir) => fs.existsSync(path.join(rootDir, dir, "package.json")));
}

/** Returns every workspace package, including private apps and examples. */
export function loadWorkspaces() {
  const rootPackage = readJson(path.join(rootDir, "package.json"));
  const seen = new Set();
  const workspaces = [];

  for (const pattern of rootPackage.workspaces ?? []) {
    for (const dir of expandPattern(pattern)) {
      if (seen.has(dir)) continue;
      seen.add(dir);

      const absDir = path.join(rootDir, dir);
      const pkg = readJson(path.join(absDir, "package.json"));
      if (!pkg.name) continue;

      workspaces.push({
        dir,
        absDir,
        pkg,
        name: pkg.name,
        publishable: pkg.private !== true,
      });
    }
  }

  return workspaces;
}

/** Workspace dependencies declared by a package, in any dependency field. */
export function workspaceDependencies(workspace, byName) {
  const declared = {
    ...(workspace.pkg.dependencies ?? {}),
    ...(workspace.pkg.devDependencies ?? {}),
    ...(workspace.pkg.peerDependencies ?? {}),
  };

  return Object.keys(declared).filter(
    (name) => name !== workspace.name && byName.has(name),
  );
}

/** Stable topological order: dependencies before dependants. */
export function topoSort(workspaces) {
  const byName = new Map(workspaces.map((workspace) => [workspace.name, workspace]));
  const state = new Map();
  const ordered = [];

  const visit = (workspace, stack) => {
    const current = state.get(workspace.name) ?? 0;
    if (current === 2) return;
    if (current === 1) {
      console.warn(
        `[workspaces] dependency cycle: ${[...stack, workspace.name].join(" -> ")}`,
      );
      return;
    }

    state.set(workspace.name, 1);
    for (const dependency of workspaceDependencies(workspace, byName)) {
      visit(byName.get(dependency), [...stack, workspace.name]);
    }
    state.set(workspace.name, 2);
    ordered.push(workspace);
  };

  for (const workspace of workspaces) visit(workspace, []);

  return ordered;
}

export function matchesPackage(workspace, query) {
  if (workspace.name === query) return true;

  const shortName = workspace.name.startsWith("@")
    ? workspace.name.split("/")[1]
    : workspace.name;

  return shortName === query;
}
