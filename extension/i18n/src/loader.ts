import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { canonicalizeLocale, normalizeLocale } from "./locale.js";
import {
  normalizeMessageTree,
  type I18nMessageTree,
  type I18nMessages,
} from "./messages.js";

export type LoadProjectLanguagesOptions<TLocale extends string = string> = {
  rootDir?: string;
  folderName?: string;
  extensions?: string[];
};

const unsafeKeys = new Set(["__proto__", "prototype", "constructor"]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertSafeSegment(segment: string, path: string) {
  if (!segment || segment === "." || segment === ".." || unsafeKeys.has(segment)) {
    throw new Error(`[AdaptiveJS i18n] Unsafe message path segment "${segment}" at "${path}".`);
  }
}

export function resolveLanguageDirectory(rootDir = process.cwd(), folderName = "language") {
  const root = resolve(rootDir);
  const directory = resolve(root, folderName);
  const pathFromRoot = relative(root, directory);

  if (pathFromRoot === ".." || pathFromRoot.startsWith(`..${sep}`) || isAbsolute(pathFromRoot)) {
    throw new Error(`[AdaptiveJS i18n] Language folder "${folderName}" must stay inside "${root}".`);
  }

  return directory;
}

function resolveExtensions(extensions: string[] | undefined) {
  const resolved = extensions ?? [".json"];
  for (const extension of resolved) {
    if (!/^\.[a-z0-9]+$/i.test(extension)) {
      throw new Error(`[AdaptiveJS i18n] Invalid language file extension "${extension}".`);
    }
  }
  return resolved;
}

function readMessageFile(filePath: string): I18nMessageTree {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(filePath, "utf8"));
  } catch (error) {
    throw new Error(`[AdaptiveJS i18n] Could not read messages from "${filePath}".`, {
      cause: error,
    });
  }

  return normalizeMessageTree(parsed, filePath);
}

function collectJsonFiles(directory: string, extensions: string[], files: string[] = []) {
  const entries = readdirSync(directory, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name));

  for (const entry of entries) {
    const filePath = join(directory, entry.name);
    if (entry.isDirectory()) {
      collectJsonFiles(filePath, extensions, files);
    } else if (entry.isFile() && extensions.includes(extname(entry.name))) {
      files.push(filePath);
    }
  }

  return files;
}

function mergeTrees(
  target: I18nMessageTree,
  source: I18nMessageTree,
  path: string,
): I18nMessageTree {
  const output = Object.create(null) as I18nMessageTree;
  for (const [key, value] of Object.entries(target)) output[key] = value;

  for (const [key, value] of Object.entries(source)) {
    if (!Object.hasOwn(output, key)) {
      output[key] = value;
      continue;
    }

    const existing = output[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      output[key] = mergeTrees(existing, value, `${path}.${key}`);
      continue;
    }

    throw new Error(`[AdaptiveJS i18n] Conflicting message path "${path}.${key}".`);
  }

  return output;
}

function assignNestedTree(
  target: I18nMessageTree,
  pathSegments: string[],
  value: I18nMessageTree,
  path: string,
): I18nMessageTree {
  if (pathSegments.length === 0) return mergeTrees(target, value, path);

  const [head, ...tail] = pathSegments;
  assertSafeSegment(head, path);
  const current = Object.hasOwn(target, head) ? target[head] : undefined;

  if (current !== undefined && !isPlainObject(current)) {
    throw new Error(`[AdaptiveJS i18n] Conflicting message path "${path}.${head}".`);
  }

  const base = (current ?? Object.create(null)) as I18nMessageTree;
  target[head] = assignNestedTree(base, tail, value, `${path}.${head}`);
  return target;
}

function loadLocaleDirectory(localeDir: string, extensions: string[]) {
  const files = collectJsonFiles(localeDir, extensions);
  if (files.length === 0) {
    throw new Error(
      `[AdaptiveJS i18n] The locale folder "${localeDir}" does not contain supported language files.`,
    );
  }

  let localeTree = Object.create(null) as I18nMessageTree;

  for (const filePath of files) {
    const parsed = readMessageFile(filePath);
    const normalized = relative(localeDir, filePath).split(sep).join("/");
    const withoutExtension = normalized.replace(/\.[^.]+$/, "");
    const pathSegments = withoutExtension === "index"
      ? []
      : withoutExtension.split("/").map((segment) => segment.trim()).filter(Boolean);

    localeTree = assignNestedTree(localeTree, pathSegments, parsed, withoutExtension);
  }

  return localeTree;
}

function findLocaleSource(
  languageDir: string,
  locale: string,
  extensions: string[],
): { directory: string } | { file: string } | null {
  const entries = readdirSync(languageDir, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name));
  const matches: ({ directory: string } | { file: string })[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const name = canonicalizeLocale(entry.name);
      if (name === locale) matches.push({ directory: join(languageDir, entry.name) });
      continue;
    }

    if (entry.isFile() && extensions.includes(extname(entry.name))) {
      const name = canonicalizeLocale(entry.name.slice(0, -extname(entry.name).length));
      if (name === locale) matches.push({ file: join(languageDir, entry.name) });
    }
  }

  if (matches.length > 1) {
    throw new Error(`[AdaptiveJS i18n] Locale "${locale}" has multiple matching folders or files.`);
  }

  return matches[0] ?? null;
}

export function loadLanguage<TLocale extends string = string>(
  locale: TLocale,
  options: LoadProjectLanguagesOptions<TLocale> = {},
): I18nMessageTree {
  const normalizedLocale = normalizeLocale(locale, "");
  if (!normalizedLocale) {
    throw new Error(`[AdaptiveJS i18n] Invalid locale "${locale}".`);
  }

  const languageDir = resolveLanguageDirectory(
    options.rootDir ?? process.cwd(),
    options.folderName ?? "language",
  );
  if (!existsSync(languageDir)) {
    throw new Error(`[AdaptiveJS i18n] No language folder was found at "${languageDir}".`);
  }

  const source = findLocaleSource(languageDir, normalizedLocale, resolveExtensions(options.extensions));
  if (!source) {
    throw new Error(`[AdaptiveJS i18n] Locale "${normalizedLocale}" was not found in "${languageDir}".`);
  }

  return "directory" in source
    ? loadLocaleDirectory(source.directory, resolveExtensions(options.extensions))
    : readMessageFile(source.file);
}

export function loadProjectLanguages<TLocale extends string = string>(
  options: LoadProjectLanguagesOptions<TLocale> = {},
): I18nMessages<TLocale> {
  const languageDir = resolveLanguageDirectory(
    options.rootDir ?? process.cwd(),
    options.folderName ?? "language",
  );
  if (!existsSync(languageDir)) {
    throw new Error(`[AdaptiveJS i18n] No language folder was found at "${languageDir}".`);
  }

  const extensions = resolveExtensions(options.extensions);
  const messages = Object.create(null) as I18nMessages<TLocale>;
  const entries = readdirSync(languageDir, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name));

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const locale = canonicalizeLocale(entry.name);
      if (!locale) {
        throw new Error(`[AdaptiveJS i18n] Invalid locale folder "${entry.name}".`);
      }
      if (Object.hasOwn(messages, locale)) {
        throw new Error(`[AdaptiveJS i18n] Duplicate locale "${locale}" after normalization.`);
      }

      messages[locale as TLocale] = loadLocaleDirectory(join(languageDir, entry.name), extensions);
      continue;
    }

    if (!entry.isFile() || !extensions.includes(extname(entry.name))) continue;

    const locale = canonicalizeLocale(entry.name.slice(0, -extname(entry.name).length));
    if (!locale) {
      throw new Error(`[AdaptiveJS i18n] Invalid locale file "${entry.name}".`);
    }
    if (Object.hasOwn(messages, locale)) {
      throw new Error(`[AdaptiveJS i18n] Duplicate locale "${locale}" after normalization.`);
    }

    messages[locale as TLocale] = readMessageFile(join(languageDir, entry.name));
  }

  if (Object.keys(messages).length === 0) {
    throw new Error(`[AdaptiveJS i18n] No locales were found in "${languageDir}".`);
  }

  return messages;
}
