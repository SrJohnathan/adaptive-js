"hydrate";

import { setHtmlLanguage } from "@adaptive-js/extension-i18n";
import { init } from "@adaptive-js/web";
import { DOCS_LOCALE_COOKIE, type DocsLocale } from "../content/locale";

export type LanguageSwitcherLabels = {
  language: string;
  switchToPortuguese: string;
  switchToEnglish: string;
};

export function LanguageSwitcher({
  locale,
  labels,
}: {
  locale: DocsLocale;
  labels: LanguageSwitcherLabels;
}) {
  init(() => {
    setHtmlLanguage(locale);
  });

  function changeLocale(next: DocsLocale) {
    if (next === locale) return;

    document.cookie = `${DOCS_LOCALE_COOKIE}=${encodeURIComponent(next)}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setHtmlLanguage(next);

    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    url.searchParams.delete("locale");
    window.location.assign(`${url.pathname}${url.search}${url.hash}`);
  }

  return (
    <div
      className="flex h-9 items-center rounded-xl border border-outline bg-surface p-0.5 text-[0.65rem] font-bold shadow-elevation-1"
      role="group"
      aria-label={labels.language}
    >
      <button
        type="button"
        onClick={() => changeLocale("pt-br")}
        aria-pressed={locale === "pt-br"}
        aria-label={labels.switchToPortuguese}
        className={`h-7 rounded-lg px-2 transition-colors duration-200 ease-standard ${locale === "pt-br" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => changeLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={labels.switchToEnglish}
        className={`h-7 rounded-lg px-2 transition-colors duration-200 ease-standard ${locale === "en" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
      >
        EN
      </button>
    </div>
  );
}
