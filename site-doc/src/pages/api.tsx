import { CodeBlock } from "../components/code-block";
import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n";

function ApiPage() {
  const snippets = useDocsSnippets();
  const { t } = useDocsI18n();
  const c = useDocsContent().api;

  return (
    <SiteShell currentPath="/api" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Callout title={c.importCalloutTitle} tone="info">{c.importCalloutText}</Callout>

      <Section id="runtime" number="01" title={c.runtime.title} description={c.runtime.description}>
        <ApiTable rows={c.runtimeApi} firstLabel={c.apiLabel} secondLabel={c.descriptionLabel} />
      </Section>

      <Section id="roteador" number="02" title={c.router.title} description={c.router.description}>
        <ApiTable rows={c.routerApi} firstLabel={c.apiLabel} secondLabel={c.descriptionLabel} />
        <CodeBlock title={t("reactiveReadingExample")} code={`const router = useRouter();

<p>{() => router.pathname()}</p>
<p>{() => JSON.stringify(router.query())}</p>`} />
      </Section>

      <Section id="pacotes" number="03" title={c.packagesSection.title} description={c.packagesSection.description}>
        <ApiTable rows={c.packages} firstLabel={c.packageLabel} secondLabel={c.responsibilityLabel} />
      </Section>

      <Section id="ferramentas" number="04" title={c.tools.title} description={c.tools.description}>
        <div className="not-prose grid gap-8 sm:grid-cols-2">
          <div className="border-t border-outline pt-4"><code className="font-mono text-xs font-bold text-lime">adaptive dev .</code><p className="mt-2 text-xs leading-6 text-on-surface-variant">{c.tools.dev}</p></div>
          <div className="border-t border-outline pt-4"><code className="font-mono text-xs font-bold text-lime">adaptive build .</code><p className="mt-2 text-xs leading-6 text-on-surface-variant">{c.tools.build}</p></div>
        </div>
        <Callout title={c.tools.calloutTitle} tone="warning">{c.tools.calloutText}</Callout>
        <p>{c.tools.transform}</p>
        <p>{c.tools.config}</p>
        <CodeBlock language="ts" title="adaptive.config.ts" code={snippets.adaptiveConfig} />
      </Section>

      <Section id="metadados" number="05" title={c.metadata.title} description={c.metadata.description}>
        <CodeBlock language="ts" title="src/pages/index.tsx" code={c.metadata.code} />
        <div className="not-prose my-6 border-t border-outline">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant">AdaptiveMetadataContext</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.metadata.context.map(([name, description]) => (
              <div key={name} className="border-t border-outline pt-4">
                <code className="font-mono text-xs font-semibold text-lime">{name}</code>
                <p className="mt-2 text-xs leading-6 text-on-surface-variant">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="not-prose my-6 border-t border-outline">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant">AdaptiveMetadata fields</p>
          <div className="not-prose my-6 border-t border-outline">
            <div className="hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-on-surface-variant sm:grid"><span>Title</span><span>Description</span></div>
            {c.metadata.fields.map(([name, description]) => (
              <div key={name} className="grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline">
                <code className="font-mono text-[0.72rem] font-semibold text-lime">{name}</code>
                <span className="text-xs leading-6 text-on-surface-variant">{description}</span>
              </div>
            ))}
          </div>
        </div>
        <Callout title={c.metadata.calloutTitle} tone="info">{c.metadata.callout}</Callout>
        <p className="text-xs leading-6 text-on-surface-variant">{c.metadata.html}</p>
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/instalacao" className="material-button material-button-primary px-4 py-3 text-xs">{c.tools.setup} <Icon name="arrow-right" size={14} /></a>
        <a href="/docs" className="material-button material-button-secondary px-4 py-3 text-xs">{c.tools.home}</a>
      </div>
    </SiteShell>
  );
}

function ApiTable({ rows, firstLabel, secondLabel }: { rows: string[][]; firstLabel: string; secondLabel: string }) {
  return (
    <div className="not-prose my-6 border-t border-outline">
      <div className="hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-on-surface-variant sm:grid"><span>{firstLabel}</span><span>{secondLabel}</span></div>
      {rows.map(([name, description]) => (
        <div key={name} className="grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline">
          <code className="font-mono text-[0.72rem] font-semibold text-lime">{name}</code>
          <span className="text-xs leading-6 text-on-surface-variant">{description}</span>
        </div>
      ))}
    </div>
  );
}

export default withDocsI18n(ApiPage, { page: "api" });
