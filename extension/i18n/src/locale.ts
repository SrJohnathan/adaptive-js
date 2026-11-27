export const DEFAULT_I18N_LANGUAGE = "en";

export function canonicalizeLocale(locale: string | null | undefined): string | null {
  if (typeof locale !== "string") return null;

  const normalized = locale.trim().replace(/_/g, "-").toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized) ? normalized : null;
}

export function normalizeLocale(
  locale: string | null | undefined,
  fallback = DEFAULT_I18N_LANGUAGE,
): string {
  return canonicalizeLocale(locale) ?? fallback;
}
