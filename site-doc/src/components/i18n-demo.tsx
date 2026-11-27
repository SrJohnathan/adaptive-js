"hydrate";

import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";
import { signal } from "@adaptive-js/web";
import type { I18nDemoLabels } from "../content/locales";
import { Icon } from "./icon";

type Locale = "pt-br" | "en" | "es";

const messages = defineMessages<Locale>({
  "pt-br": {
    greeting: "Olá, {name}!",
    items: "Você tem {count} itens.",
    fallback: "Este texto existe apenas no idioma de fallback.",
  },
  en: {
    greeting: "Hello, {name}!",
    items: "You have {count} items.",
    fallback: "This text only exists in the fallback language.",
  },
  es: {
    greeting: "¡Hola, {name}!",
    items: "Tienes {count} elementos.",
  },
});

const { I18nProvider, useI18n } = createI18n<Locale>({
  locale: "pt-br",
  fallbackLocale: "en",
  messages,
});

const locales: { code: Locale; label: string }[] = [
  { code: "pt-br", label: "Português" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

function LanguageSwitcher({ activeLanguage }: { activeLanguage: string }) {
  const i18n = useI18n();

  return (
    <div>
      <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{activeLanguage}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {locales.map((locale) => (
          <button
            key={locale.code}
            type="button"
            onClick={() => i18n.setLocale(locale.code)}
            className={() => `rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors duration-200 ease-standard ${i18n.locale() === locale.code ? "border-primary bg-primary text-on-primary" : "border-outline bg-surface text-on-surface-variant hover:border-outline-strong hover:text-on-surface"}`}
          >
            {locale.label}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-[#122d26] px-4 py-3 font-mono text-[0.68rem] leading-6 text-[#d8e8dd]">
        locale: <span className="text-emerald-300">{() => i18n.locale()}</span><br />
        fallback: <span className="text-emerald-300">{() => i18n.fallbackLocale()}</span>
      </div>
    </div>
  );
}

function TranslationPreview({ labels }: { labels: I18nDemoLabels }) {
  const i18n = useI18n();
  const [quantity, setQuantity] = signal(3);

  return (
    <div className="border-t border-outline pt-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-leaf">{labels.reactiveTranslation}</p>
        <Icon name="book" size={16} className="text-leaf" />
      </div>
      <p aria-live="polite" className="mt-5 text-2xl font-bold tracking-[-0.03em] text-on-surface">{() => i18n.t("greeting", { name: "Ada" })}</p>
      <div className="mt-5 flex items-center gap-3">
        <button type="button" onClick={() => setQuantity((value) => Math.max(0, value - 1))} className="h-9 w-9 rounded-lg border border-outline bg-surface text-lg text-on-surface transition-colors hover:bg-surface-container" aria-label={labels.decrement}>−</button>
        <span className="font-mono text-lg font-bold text-lime">{() => quantity()}</span>
        <button type="button" onClick={() => setQuantity((value) => value + 1)} className="h-9 w-9 rounded-lg border border-outline bg-surface text-lg text-on-surface transition-colors hover:bg-surface-container" aria-label={labels.increment}>+</button>
      </div>
      <p className="mt-4 text-sm text-on-surface">{() => i18n.t("items", { count: quantity() })}</p>
      <div className="mt-5 border-t border-leaf/15 pt-4">
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted">{labels.fallback}</p>
        <p className="mt-1.5 text-xs leading-6 text-muted">{() => i18n.t("fallback")}</p>
      </div>
    </div>
  );
}

export default function I18nDemo({ labels }: { labels: I18nDemoLabels }) {
  return (
    <I18nProvider>
      <div className="not-prose my-7 overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-2">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="book" size={15} className="text-leaf" /> {labels.title}</div>
          <span className="rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime">"hydrate"</span>
        </div>
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2">
          <LanguageSwitcher activeLanguage={labels.activeLanguage} />
          <TranslationPreview labels={labels} />
        </div>
        <div className="border-t border-outline bg-surface-low px-5 py-3 text-[0.68rem] leading-5 text-on-surface-variant sm:px-6">
          {labels.explanation}
        </div>
      </div>
    </I18nProvider>
  );
}
