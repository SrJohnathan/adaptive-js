#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateDir = path.join(__dirname, "template");
const monorepoRoot = path.resolve(__dirname, "..");

// Kept in sync with packages/* and extension/* by scripts/check-packages.mjs.
const ADAPTER_VERSION = "0.1.1";
const WEB_VERSION = "0.0.4";
const CI_VERSION = "0.0.4";
const SHARED_VERSION = "0.0.1";
const EXT_COMPONENTS_VERSION = "0.0.4";
const EXT_AUTH_VERSION = "0.0.4";
const EXT_SECURITY_VERSION = "0.0.1";
const EXT_I18N_VERSION = "0.0.4";
const EXT_ICONS_VERSION = "0.0.4";

const EXTENSIONS = [
  {
    key: "components",
    dir: "components",
    packageName: "@adaptive-js/components",
    version: EXT_COMPONENTS_VERSION,
    description: "UI primitives, virtualization and Reveal",
  },
  {
    key: "auth",
    dir: "auth",
    packageName: "@adaptive-js/extension-auth",
    version: EXT_AUTH_VERSION,
    description: "server-first authentication and sessions",
  },
  {
    key: "security",
    dir: "security",
    packageName: "@adaptive-js/extension-security",
    version: EXT_SECURITY_VERSION,
    description: "security headers, rate limiting and runtime guards",
  },
  {
    key: "i18n",
    dir: "i18n",
    packageName: "@adaptive-js/extension-i18n",
    version: EXT_I18N_VERSION,
    description: "reactive translations, fallback and server-side loader",
  },
  {
    key: "icons",
    dir: "lucide-animation-icons",
    packageName: "@adaptive-js/extension-lucide-animation-icons",
    version: EXT_ICONS_VERSION,
    description: "animated Lucide icons",
  },
];

const CORE_PACKAGES = [
  "@adaptive-js/adapter",
  "@adaptive-js/ci",
  "@adaptive-js/shared",
  "@adaptive-js/web",
];

const REGISTRY_URL = (process.env.ADAPTIVE_REGISTRY_URL ?? "https://registry.npmjs.org").replace(/\/+$/, "");
const LATEST_TIMEOUT_MS = 2500;

const args = process.argv.slice(2);
const positionals = [];
const unsupportedOptions = [];
let localMode = false;
let noLatest = false;
// undefined = ask, "" = none, "i18n,icons" = explicit list.
let extensionSelection;

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];

  if (arg === "--local") {
    localMode = true;
    continue;
  }

  if (arg === "--no-latest") {
    noLatest = true;
    continue;
  }

  if (arg === "--no-ext") {
    extensionSelection = "";
    continue;
  }

  if (arg === "--ext") {
    extensionSelection = args[index + 1] ?? "";
    index += 1;
    continue;
  }

  if (arg.startsWith("--ext=")) {
    extensionSelection = arg.slice("--ext=".length);
    continue;
  }

  if (arg.startsWith("-")) {
    unsupportedOptions.push(arg);
    continue;
  }

  positionals.push(arg);
}

if (positionals.length === 0 || positionals.length > 1) {
  console.error("Usage: create-adaptive-app <project-name> [--local] [--ext <list> | --no-ext] [--no-latest]");
  console.error("");
  console.error("Extensions:");
  for (const extension of EXTENSIONS) {
    console.error(`  ${extension.key.padEnd(12)} ${extension.packageName}`);
  }
  process.exit(1);
}

if (unsupportedOptions.length > 0) {
  console.error(`Unsupported option: ${unsupportedOptions[0]}`);
  console.error("Supported options: --local, --ext <list>, --no-ext, --no-latest");
  process.exit(1);
}

const projectName = positionals[0];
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

const selectedExtensions = await selectExtensions();
const latest = await resolveLatestVersions(
  [...CORE_PACKAGES, ...selectedExtensions.map((extension) => extension.packageName)],
  { enabled: !localMode && !noLatest },
);

if (!localMode && !noLatest) {
  console.log(latest.size > 0
    ? "Using the latest published versions from the registry."
    : "Could not reach the registry; using the versions bundled with this CLI.");
}

const replacements = createReplacements(targetDir, latest);
await copyDir(templateDir, targetDir, replacements);

if (selectedExtensions.length > 0) {
  await addExtensionDependencies(targetDir, selectedExtensions, latest);
}

console.log(`Adaptive app created at ${targetDir}`);

if (selectedExtensions.length > 0) {
  console.log(`Extensions: ${selectedExtensions.map((extension) => extension.packageName).join(", ")}`);
}

console.log("");
console.log("Next steps:");
console.log(`  cd ${projectName}`);
console.log("  npm install");
console.log("  npm run dev");

/**
 * Busca o dist-tag `latest` de cada pacote no registry. Timeout, erro de rede
 * ou pacote inexistente caem no fallback: as versões embutidas neste arquivo,
 * mantidas em sincronia com o monorepo por scripts/check-packages.mjs.
 */
async function resolveLatestVersions(packageNames, options) {
  if (!options.enabled || packageNames.length === 0) return new Map();

  const resolved = await Promise.all(packageNames.map(async (packageName) => {
    try {
      const response = await fetch(`${REGISTRY_URL}/${packageName}/latest`, {
        headers: { accept: "application/vnd.npm.install-v1+json" },
        signal: AbortSignal.timeout(LATEST_TIMEOUT_MS),
      });

      if (!response.ok) return null;

      const body = await response.json();
      const version = body?.version;

      if (typeof version !== "string" || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
        return null;
      }

      return [packageName, version];
    } catch {
      return null;
    }
  }));

  return new Map(resolved.filter(Boolean));
}

function createReplacements(targetDir, latest) {
  const dependency = (packageName, fallbackVersion) => `^${latest.get(packageName) ?? fallbackVersion}`;

  const replacements = {
    __APP_NAME__: appName,
    __ADAPTER_DEP__: dependency("@adaptive-js/adapter", ADAPTER_VERSION),
    __WEB_DEP__: dependency("@adaptive-js/web", WEB_VERSION),
    __CI_DEP__: dependency("@adaptive-js/ci", CI_VERSION),
    __SHARED_DEP__: dependency("@adaptive-js/shared", SHARED_VERSION),
    __ADAPTIVE_DEV__: "adaptive dev .",
    __ADAPTIVE_BUILD__: "adaptive build .",
  };

  if (!localMode) return replacements;

  const relativeRoot = normalizePath(path.relative(targetDir, monorepoRoot));
  const ciEntry = normalizePath(path.join(relativeRoot, "packages", "ci", "dist", "index.js"));

  replacements.__ADAPTER_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "adaptive-adapter"))}`;
  replacements.__WEB_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "web"))}`;
  replacements.__CI_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "ci"))}`;
  replacements.__SHARED_DEP__ = `file:${normalizePath(path.join(relativeRoot, "packages", "shared"))}`;
  replacements.__ADAPTIVE_DEV__ = jsonStringContent(`node "${ciEntry}" dev .`);
  replacements.__ADAPTIVE_BUILD__ = jsonStringContent(`node "${ciEntry}" build .`);

  return replacements;
}

async function selectExtensions() {
  if (extensionSelection !== undefined) {
    return resolveExtensionSelection(extensionSelection);
  }

  if (!process.stdin.isTTY) {
    console.log("No extensions selected (non-interactive run). Pass --ext <list> to add them.");
    return [];
  }

  printExtensionMenu();

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    while (true) {
      const answer = await askLine(rl, "Which extensions? (numbers separated by comma, Enter for none): ");

      // null = stdin fechou (EOF) no meio do prompt: segue sem extensões.
      if (answer === null || answer.trim() === "") return [];

      const selection = parseExtensionNumbers(answer);
      if (selection) return selection;

      console.log("Invalid selection. Use the numbers from the list, for example: 1,3");
    }
  } catch (error) {
    if (error?.name === "AbortError" || error?.code === "ERR_USE_AFTER_CLOSE") {
      console.log("");
      console.log("Cancelled.");
      process.exit(1);
    }
    throw error;
  } finally {
    rl.close();
  }
}

/**
 * `rl.question` nunca resolve se o stdin fechar antes da resposta, então
 * corremos a pergunta contra o evento "close".
 */
function askLine(rl, prompt) {
  return new Promise((resolve) => {
    let settled = false;

    const onClose = () => {
      if (settled) return;
      settled = true;
      resolve(null);
    };

    rl.once("close", onClose);

    rl.question(prompt).then(
      (value) => {
        if (settled) return;
        settled = true;
        rl.off("close", onClose);
        resolve(value);
      },
      () => {
        if (settled) return;
        settled = true;
        rl.off("close", onClose);
        resolve(null);
      },
    );
  });
}

function printExtensionMenu() {
  console.log("");
  console.log("Optional extensions:");
  for (const [index, extension] of EXTENSIONS.entries()) {
    console.log(`  ${`${index + 1})`.padEnd(3)} ${extension.packageName.padEnd(48)} ${extension.description}`);
  }
  console.log("");
}

function parseExtensionNumbers(value) {
  const tokens = value.split(/[\s,]+/).filter(Boolean);
  if (tokens.length === 0) return null;

  const selected = [];

  for (const token of tokens) {
    const index = Number(token);
    if (!Number.isInteger(index) || index < 1 || index > EXTENSIONS.length) return null;

    const extension = EXTENSIONS[index - 1];
    if (!selected.includes(extension)) selected.push(extension);
  }

  return selected;
}

function resolveExtensionSelection(value) {
  const tokens = String(value).split(/[\s,]+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const selected = [];

  for (const token of tokens) {
    const normalized = token.toLowerCase();
    const extension = EXTENSIONS.find(
      (item) =>
        item.key === normalized ||
        item.dir === normalized ||
        item.packageName === normalized,
    );

    if (!extension) {
      console.error(`Unknown extension: ${token}`);
      console.error(`Available: ${EXTENSIONS.map((item) => item.key).join(", ")}`);
      process.exit(1);
    }

    if (!selected.includes(extension)) selected.push(extension);
  }

  return selected;
}

async function addExtensionDependencies(targetDir, extensions, latest) {
  const packageJsonPath = path.join(targetDir, "package.json");
  const packageJson = JSON.parse(await fs.readFile(packageJsonPath, "utf8"));
  const dependencies = packageJson.dependencies ?? {};

  for (const extension of extensions) {
    dependencies[extension.packageName] = localMode
      ? `file:${localExtensionSpec(targetDir, extension)}`
      : `^${latest.get(extension.packageName) ?? extension.version}`;
  }

  packageJson.dependencies = sortKeys(dependencies);
  await fs.writeFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`, "utf8");
}

function localExtensionSpec(targetDir, extension) {
  const relativeRoot = normalizePath(path.relative(targetDir, monorepoRoot));
  return normalizePath(path.join(relativeRoot, "extension", extension.dir));
}

function sortKeys(record) {
  return Object.fromEntries(Object.entries(record).sort(([a], [b]) => a.localeCompare(b)));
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
