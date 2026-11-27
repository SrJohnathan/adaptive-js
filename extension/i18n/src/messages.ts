import { canonicalizeLocale } from "./locale.js";

export type I18nPrimitive = string | number | boolean | null | undefined;
export type I18nParams = Record<string, I18nPrimitive>;
export type I18nMessageValue = string | I18nMessageTree;
export type I18nMessageTree = {
  [key: string]: I18nMessageValue;
};
export type I18nMessages<TLocale extends string = string> = Record<TLocale, I18nMessageTree>;

const unsafeKeys = new Set(["__proto__", "prototype", "constructor"]);
const normalizedMessages = new WeakMap<object, I18nMessages<any>>();

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertSafeKey(key: string, path: string) {
  if (unsafeKeys.has(key)) {
    throw new Error(`[AdaptiveJS i18n] Unsafe message key "${key}" at "${path}".`);
  }
}

export function normalizeMessageTree(value: unknown, path = "messages"): I18nMessageTree {
  if (!isPlainObject(value)) {
    throw new Error(`[AdaptiveJS i18n] "${path}" must be an object of messages.`);
  }

  const output = Object.create(null) as I18nMessageTree;

  for (const [key, entry] of Object.entries(value)) {
    assertSafeKey(key, path);

    if (typeof entry === "string") {
      output[key] = entry;
      continue;
    }

    if (isPlainObject(entry)) {
      output[key] = normalizeMessageTree(entry, `${path}.${key}`);
      continue;
    }

    throw new Error(
      `[AdaptiveJS i18n] "${path}.${key}" must be a string or a nested message object. Functions are not serializable across hydration boundaries.`,
    );
  }

  return output;
}

export function normalizeMessages<TLocale extends string>(
  messages: I18nMessages<TLocale>,
): I18nMessages<TLocale> {
  if (!isPlainObject(messages)) {
    throw new Error("[AdaptiveJS i18n] messages must be an object keyed by locale.");
  }

  const cached = normalizedMessages.get(messages);
  if (cached) return cached as I18nMessages<TLocale>;

  const output = Object.create(null) as I18nMessages<TLocale>;

  for (const [key, tree] of Object.entries(messages)) {
    const locale = canonicalizeLocale(key);
    if (!locale) {
      throw new Error(`[AdaptiveJS i18n] Invalid locale key "${key}".`);
    }
    if (Object.hasOwn(output, locale)) {
      throw new Error(`[AdaptiveJS i18n] Duplicate locale "${locale}" after normalization.`);
    }

    output[locale as TLocale] = normalizeMessageTree(tree, `messages.${key}`);
  }

  if (Object.keys(output).length === 0) {
    throw new Error("[AdaptiveJS i18n] At least one locale is required.");
  }

  normalizedMessages.set(messages, output);
  return output;
}

function resolvePathValue(
  tree: I18nMessageTree | undefined,
  key: string,
): I18nMessageValue | undefined {
  if (!tree) return undefined;
  if (Object.hasOwn(tree, key)) return tree[key];

  let current: I18nMessageValue | undefined = tree;
  for (const segment of key.split(".")) {
    if (!current || typeof current === "string") return undefined;
    if (!Object.hasOwn(current, segment)) return undefined;
    current = current[segment];
  }

  return current;
}

function interpolateMessage(template: string, params?: I18nParams) {
  if (!params) return template;

  return template.replace(/\{([^}]+)\}/g, (_, token: string) => {
    const key = token.trim();
    if (!Object.hasOwn(params, key)) return "";
    const value = params[key];
    return value == null ? "" : String(value);
  });
}

export function resolveMessage<TLocale extends string>(
  messages: I18nMessages<TLocale>,
  locale: TLocale,
  fallbackLocale: TLocale,
  key: string,
  params?: I18nParams,
): string {
  const message = resolvePathValue(messages[locale], key)
    ?? resolvePathValue(messages[fallbackLocale], key);

  return typeof message === "string" ? interpolateMessage(message, params) : key;
}

export function hasMessage<TLocale extends string>(
  messages: I18nMessages<TLocale>,
  locale: TLocale,
  fallbackLocale: TLocale,
  key: string,
): boolean {
  return resolvePathValue(messages[locale], key) !== undefined
    || resolvePathValue(messages[fallbackLocale], key) !== undefined;
}
