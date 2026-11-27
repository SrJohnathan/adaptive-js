import {
  createContext,
  events,
  signal,
  useContext,
  type AdaptiveNode,
  type MaybeSignal,
} from "@adaptive-js/web";
import {
  DEFAULT_I18N_LANGUAGE,
  normalizeLocale,
} from "./locale.js";
import {
  hasMessage,
  normalizeMessages,
  resolveMessage,
  type I18nMessages,
  type I18nParams,
} from "./messages.js";

export { DEFAULT_I18N_LANGUAGE, canonicalizeLocale, normalizeLocale } from "./locale.js";
export type {
  I18nMessageTree,
  I18nMessageValue,
  I18nMessages,
  I18nParams,
  I18nPrimitive,
} from "./messages.js";

export type I18nConfig<TLocale extends string = string> = {
  locale?: TLocale;
  fallbackLocale?: TLocale;
  messages: I18nMessages<TLocale>;
};

export type I18nProviderProps<TLocale extends string = string> = {
  locale?: MaybeSignal<TLocale>;
  fallbackLocale?: MaybeSignal<TLocale>;
  messages?: MaybeSignal<I18nMessages<TLocale>>;
  children?: AdaptiveNode;
};

export type I18nApi<TLocale extends string = string> = {
  locale: () => TLocale;
  fallbackLocale: () => TLocale;
  setLocale: (next: TLocale | ((prev: TLocale) => TLocale)) => void;
  t: (key: string, params?: I18nParams) => string;
  has: (key: string, locale?: TLocale) => boolean;
  messages: () => I18nMessages<TLocale>;
};

export type HtmlLanguageOptions = {
  defaultValue?: string;
};

function readMaybeSignal<T>(value: MaybeSignal<T>): T {
  return typeof value === "function" ? (value as () => T)() : value;
}

function requireLocale<TLocale extends string>(
  messages: I18nMessages<TLocale>,
  value: TLocale,
  label: string,
): TLocale {
  const locale = normalizeLocale(value) as TLocale;
  if (!Object.hasOwn(messages, locale)) {
    throw new Error(`[AdaptiveJS i18n] ${label} "${locale}" is not present in messages.`);
  }
  return locale;
}

export function getHtmlLanguage(options: HtmlLanguageOptions = {}) {
  const defaultValue = options.defaultValue ?? DEFAULT_I18N_LANGUAGE;
  if (typeof document === "undefined") return defaultValue;
  return document.documentElement.lang || defaultValue;
}

export function setHtmlLanguage(locale: string) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = normalizeLocale(locale);
}

export function syncHtmlLanguage(locale: string) {
  const normalized = normalizeLocale(locale);
  setHtmlLanguage(normalized);
  return normalized;
}

export function getBrowserLanguage(options: HtmlLanguageOptions = {}) {
  const defaultValue = options.defaultValue ?? DEFAULT_I18N_LANGUAGE;
  if (typeof navigator === "undefined") return defaultValue;
  return normalizeLocale(navigator.language, defaultValue);
}

export function useHtmlLanguage(locale: MaybeSignal<string>) {
  events(() => {
    setHtmlLanguage(readMaybeSignal(locale));
  }, [locale]);
}

export function createI18n<TLocale extends string>(config: I18nConfig<TLocale>) {
  const I18nContext = createContext<I18nApi<TLocale> | null>(null);
  const configMessages = normalizeMessages(config.messages);
  const availableLocales = Object.keys(configMessages) as TLocale[];
  const defaultLocale = config.locale !== undefined
    ? requireLocale(configMessages, config.locale, "Configured locale")
    : (availableLocales.includes(DEFAULT_I18N_LANGUAGE as TLocale)
      ? DEFAULT_I18N_LANGUAGE as TLocale
      : availableLocales[0]);
  const defaultFallbackLocale = config.fallbackLocale !== undefined
    ? requireLocale(configMessages, config.fallbackLocale, "Configured fallbackLocale")
    : defaultLocale;

  function I18nProvider(props: I18nProviderProps<TLocale>) {
    const initialMessages = normalizeMessages(
      readMaybeSignal(props.messages) ?? configMessages,
    );
    const initialLocale = props.locale !== undefined
      ? requireLocale(initialMessages, readMaybeSignal(props.locale), "Provider locale")
      : defaultLocale;
    const initialFallbackLocale = props.fallbackLocale !== undefined
      ? requireLocale(initialMessages, readMaybeSignal(props.fallbackLocale), "Provider fallbackLocale")
      : defaultFallbackLocale;

    const [locale, setLocale] = signal(initialLocale);
    const [fallbackLocale, setFallbackLocale] = signal(initialFallbackLocale);
    const [messages, setMessages] = signal(initialMessages);

    events(() => {
      const nextMessages = normalizeMessages(
        readMaybeSignal(props.messages) ?? configMessages,
      );
      const nextFallbackLocale = props.fallbackLocale !== undefined
        ? requireLocale(nextMessages, readMaybeSignal(props.fallbackLocale), "Provider fallbackLocale")
        : defaultFallbackLocale;

      setMessages(nextMessages);
      setFallbackLocale(nextFallbackLocale);
      if (props.locale !== undefined) {
        setLocale(requireLocale(nextMessages, readMaybeSignal(props.locale), "Provider locale"));
      }
    }, [props.locale, props.fallbackLocale, props.messages]);

    useHtmlLanguage(locale);

    const api: I18nApi<TLocale> = {
      locale,
      fallbackLocale,
      setLocale: (next) => {
        if (typeof next === "function") {
          setLocale((previous) => requireLocale(messages(), next(previous), "Locale"));
          return;
        }

        setLocale(requireLocale(messages(), next, "Locale"));
      },
      t: (key, params) => resolveMessage(messages(), locale(), fallbackLocale(), key, params),
      has: (key, overrideLocale) => {
        const requestedLocale = overrideLocale === undefined
          ? locale()
          : normalizeLocale(overrideLocale) as TLocale;
        return hasMessage(messages(), requestedLocale, fallbackLocale(), key);
      },
      messages: () => messages(),
    };

    return I18nContext.Provider({
      value: api,
      children: props.children,
    });
  }

  function useI18n() {
    const api = useContext(I18nContext);
    if (!api) {
      throw new Error("useI18n must be used inside an I18nProvider in the same boundary.");
    }
    return api;
  }

  return { I18nProvider, useI18n };
}

export function defineMessages<TLocale extends string>(messages: I18nMessages<TLocale>) {
  return messages;
}
