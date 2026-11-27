import { CodeBlock } from "../components/code-block";
import I18nDemo from "../components/i18n-demo";
import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n";

const localDependencies = `{
  "dependencies": {
    "@adaptive-js/components": "file:../../extension/components",
    "@adaptive-js/extension-auth": "file:../../extension/auth",
    "@adaptive-js/extension-security": "file:../../extension/security",
    "@adaptive-js/extension-i18n": "file:../../extension/i18n",
    "@adaptive-js/extension-lucide-animation-icons": "file:../../extension/lucide-animation-icons"
  }
}`;

const authExample = `"server";

import { createAuth } from "@adaptive-js/extension-auth/server";
import { createMemoryAuthAdapter } from "@adaptive-js/extension-auth/memory-adapter";

export const auth = createAuth({
  adapter: createMemoryAuthAdapter(),
  csrf: { allowedOrigins: ["https://app.example.com"] }
});

export const updateProfile = auth.action(
  async ({ session }) => ({ userId: session.userId })
);`;

const authClientExample = `"hydrate";

import { createAuthClient } from "@adaptive-js/extension-auth/client";

export const { AuthProvider, useAuth } = createAuthClient({
  autoClearOnExpired: true
});

export function UserGreeting() {
  const auth = useAuth();
  return <p>{() => auth.user()?.name ?? "Guest"}</p>;
}`;

const securityExample = `import { createSecurity } from "@adaptive-js/extension-security";

export const security = createSecurity({
  allowedOrigins: ["https://app.example.com"]
});

const nonce = security.generateNonce();
security.applyHeaders(response, { nonce });
await security.protectAction(request, { actionName: "updateProfile" });`;

const i18nConfigExample = `import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";

type Locale = "pt-br" | "en";

export const messages = defineMessages<Locale>({
  "pt-br": {
    greeting: "Olá, {name}!",
    items: "Você tem {count} itens.",
    changeLanguage: "Mudar para inglês"
  },
  en: {
    greeting: "Hello, {name}!",
    items: "You have {count} items.",
    changeLanguage: "Switch to Portuguese"
  }
});

export const { I18nProvider, useI18n } = createI18n<Locale>({
  locale: "pt-br",
  fallbackLocale: "en",
  messages
});`;

const i18nPageExample = `"hydrate";

import { I18nProvider, useI18n } from "../i18n";

function LanguageSwitcher() {
  const i18n = useI18n();

  return (
    <button onClick={() => i18n.setLocale("en")}>
      {() => i18n.t("changeLanguage")}
    </button>
  );
}

function Greeting() {
  const i18n = useI18n();
  return <h1>{() => i18n.t("greeting", { name: "Ada" })}</h1>;
}

export default function Page() {
  return (
    <I18nProvider>
      <LanguageSwitcher />
      <Greeting />
    </I18nProvider>
  );
}`;

const i18nLoaderExample = `"server";

import { loadProjectLanguages } from "@adaptive-js/extension-i18n/loader";

export const messages = loadProjectLanguages<"pt-br" | "en">();`;

const lucideExample = `"hydrate";

import { BellIcon } from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  return (
    <button type="button" aria-label="Notifications">
      <BellIcon size={24} animateOnHover duration={900} />
    </button>
  );
}`;

function ExtensionsPage() {
  const snippets = useDocsSnippets();
  const { t } = useDocsI18n();
  const content = useDocsContent();
  const c = content.extensions;

  return (
    <SiteShell currentPath="/extensoes" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Section id="pacotes" number="01" title={c.packageSection.title} description={c.packageSection.description}>
        <ApiTable rows={c.packages} firstLabel={c.packageSection.package} secondLabel={c.packageSection.responsibility} />
        <CodeBlock language="json" title={t("localDependencies")} code={localDependencies} />
        <Callout title={c.packageSection.calloutTitle} tone="info">{c.packageSection.calloutText}</Callout>
      </Section>

      <Section id="components" number="02" title="@adaptive-js/components" description={c.components.description}>
        <ApiTable rows={c.componentsApi} firstLabel={c.api} secondLabel={c.descriptionLabel} />
        <p>{c.components.text}</p>

        <h3 id="reveal" className="mt-9 scroll-mt-24 text-xl font-bold text-ink">Conditional UI: Reveal</h3>
        <p>{c.components.revealText}</p>
        <CodeBlock title="reveal.tsx" code={snippets.revealSnippet} />
        <ul className="space-y-2 text-sm leading-7">
          {c.components.revealItems.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="auth" number="03" title="@adaptive-js/extension-auth" description={c.auth.description}>
        <ApiTable rows={c.authApi} firstLabel={c.api} secondLabel={c.descriptionLabel} />
        <CodeBlock title="src/auth.tsx" code={authExample} />
        <Callout title={c.auth.calloutTitle} tone="warning">{c.auth.calloutText}</Callout>
        <CodeBlock title="auth-client.tsx" code={authClientExample} />
        <p>{c.auth.memoryText}</p>
      </Section>

      <Section id="security" number="04" title="@adaptive-js/extension-security" description={c.security.description}>
        <ApiTable rows={c.securityApi} firstLabel={c.api} secondLabel={c.descriptionLabel} />
        <CodeBlock title="src/security.ts" code={securityExample} />
        <p>{c.security.exports}</p>
        <Callout title={c.security.calloutTitle} tone="warning">{c.security.calloutText}</Callout>
      </Section>

      <Section id="i18n" number="05" title="@adaptive-js/extension-i18n" description={c.i18n.description}>
        <I18nDemo labels={content.demos.i18nDemo} />
        <ApiTable rows={c.i18nApi} firstLabel={c.api} secondLabel={c.descriptionLabel} />
        <CodeBlock title="src/i18n.ts" code={i18nConfigExample} />
        <CodeBlock title="src/pages/index.tsx" code={i18nPageExample} />
        <ul className="space-y-2 text-sm leading-7">
          {c.i18n.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="mt-9 text-xl font-bold text-ink">{c.i18n.loaderTitle}</h3>
        <p>{c.i18n.loaderText}</p>
        <CodeBlock title="src/translations.ts" code={i18nLoaderExample} />
        <Callout title={c.i18n.loaderCalloutTitle} tone="warning">{c.i18n.loaderCalloutText}</Callout>
      </Section>

      <Section id="lucide" number="06" title="@adaptive-js/extension-lucide-animation-icons" description={c.lucide.description}>
        <CodeBlock title="notifications.tsx" code={lucideExample} />
        <ul className="space-y-2 text-sm leading-7">
          {c.lucide.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <a href="/icones" className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime">{c.lucide.gallery} <Icon name="arrow-right" size={14} /></a>
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/reatividade" className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime">{c.lucide.back} <Icon name="arrow-right" size={14} /></a>
        <a href="/api" className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink">{c.lucide.api} <Icon name="code" size={14} className="text-leaf" /></a>
      </div>
    </SiteShell>
  );
}

function ApiTable({ rows, firstLabel, secondLabel }: { rows: string[][]; firstLabel: string; secondLabel: string }) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border border-outline bg-surface">
      <div className="hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted sm:grid"><span>{firstLabel}</span><span>{secondLabel}</span></div>
      {rows.map(([name, description]) => (
        <div key={name} className="grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline">
          <code className="font-mono text-[0.72rem] font-semibold text-leaf">{name}</code>
          <span className="text-xs leading-6 text-muted">{description}</span>
        </div>
      ))}
    </div>
  );
}

export default withDocsI18n(ExtensionsPage, {
  page: "extensions",
  examples: {
    extensionDependencies: localDependencies,
    auth: authExample,
    authClient: authClientExample,
    security: securityExample,
    i18nConfig: i18nConfigExample,
    i18nPage: i18nPageExample,
    i18nLoader: i18nLoaderExample,
    lucide: lucideExample,
  },
});
