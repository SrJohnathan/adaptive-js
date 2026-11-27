# @adaptive-js/extension-i18n

Reactive internationalization for AdaptiveJS: locale signals, nested message keys, fallback locales, interpolation, and a server-side loader.

## Install

```bash
npm install @adaptive-js/extension-i18n
```

## Usage

```tsx
import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";

const messages = defineMessages({
  en: { greeting: "Hello, {name}!" },
  "pt-BR": { greeting: "Olá, {name}!" },
});

const { I18nProvider, useI18n } = createI18n({
  locale: "en",
  fallbackLocale: "en",
  messages,
});

function Greeting() {
  const { t, setLocale } = useI18n();

  return (
    <p onClick={() => setLocale("pt-BR")}>
      {t("greeting", { name: "Ada" })}
    </p>
  );
}
```

## Server-side loader

```ts
import { loadProjectLanguages, resolveLanguageDirectory } from "@adaptive-js/extension-i18n/loader";
```

`loadProjectLanguages` reads JSON message files from the app's `language` directory (configurable) so the server can render the right locale before hydration.

## License

MIT
