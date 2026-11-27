#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateDir = path.join(__dirname, "template");
const monorepoRoot = path.resolve(__dirname, "..");

// Kept in sync with packages/web and packages/ci by scripts/check-packages.mjs.
const WEB_VERSION = "0.0.1";
const CI_VERSION = "0.0.1";

const args = process.argv.slice(2);
const projectName = args.find((arg) => !arg.startsWith("--"));
const localMode = args.includes("--local");
const unsupportedOption = args.find((arg) => arg.startsWith("--") && arg !== "--local");

if (!projectName || args.filter((arg) => !arg.startsWith("--")).length > 1) {
  console.error("Usage: create-adaptive-app <project-name> [--local]");
  process.exit(1);
}

if (unsupportedOption) {
  console.error(`Unsupported option: ${unsupportedOption}. This scaffold uses Tailwind 4.`);
  process.exit(1);
}

const targetDir = path.resolve(process.cwd(), projectName);
const appName = path.basename(targetDir);

if (!/^[a-z0-9][a-z0-9._-]*$/i.test(appName)) {
  console.error(`Invalid project name: ${appName}`);
  process.exit(1);
}

try {
  await fs.access(targetDir);
  console.error(`Directory already exists: ${targetDir}`);
  process.exit(1);
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

const replacements = createReplacements(targetDir);
await copyDir(templateDir, targetDir, replacements);

console.log(`Adaptive app created at ${targetDir}`);
console.log("");
console.log("Next steps:");
console.log(`  cd ${projectName}`);
console.log("  npm install");
console.log("  npm run dev");

function createReplacements(targetDir) {
  const replacements = {
    __APP_NAME__: appName,
    __WEB_DEP__: `^${WEB_VERSION}`,
    __CI_DEP__: `^${CI_VERSION}`,
    __ADAPTIVE_DEV__: "adaptive dev .",
    __ADAPTIVE_BUILD__: "adaptive build .",
  };

  if (!localMode) return replacements;

  const relativeRoot = normalizePath(path.relative(targetDir, monorepoRoot));
  const ciEntry = normalizePath(path.join(relativeRoot, "packages", "ci", "dist", "index.js"));

  replacements.__WEB_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "web"))}`;
  replacements.__CI_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "ci"))}`;
  replacements.__ADAPTIVE_DEV__ = jsonStringContent(`node "${ciEntry}" dev .`);
  replacements.__ADAPTIVE_BUILD__ = jsonStringContent(`node "${ciEntry}" build .`);

  return replacements;
}

function jsonStringContent(value) {
  return JSON.stringify(value).slice(1, -1);
}

function normalizePath(value) {
  return value.split(path.sep).join("/");
}

async function copyDir(fromDir, toDir, replacements) {
  await fs.mkdir(toDir, { recursive: true });
  const entries = await fs.readdir(fromDir, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(fromDir, entry.name);
    const targetName = entry.name === "_gitignore" ? ".gitignore" : entry.name;
    const targetPath = path.join(toDir, targetName);

    if (entry.isDirectory()) {
      await copyDir(sourcePath, targetPath, replacements);
      continue;
    }

    let content = await fs.readFile(sourcePath, "utf8");
    for (const [token, replacement] of Object.entries(replacements)) {
      content = content.replaceAll(token, replacement);
    }
    await fs.writeFile(targetPath, content, "utf8");
  }
}
