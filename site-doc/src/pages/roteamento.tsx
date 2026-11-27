import { CodeBlock } from "../components/code-block";
import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsSnippets, withDocsI18n } from "../i18n";

const navigationIcons = ["route", "code", "monitor"] as const;

function RoutingPage() {
  const snippets = useDocsSnippets();
  const c = useDocsContent().routing;

  return (
    <SiteShell currentPath="/roteamento" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Section id="arquivos" number="01" title={c.files.title} description={c.files.description}>
        <CodeBlock language="bash" title="src/pages" code={snippets.fileRoutes} />
        <p>{c.files.text}</p>
      </Section>

      <Section id="dinamicas" number="02" title={c.dynamic.title} description={c.dynamic.description}>
        <CodeBlock title="src/pages/blog/[slug].tsx" code={snippets.dynamicRoute} />
        <Callout title={c.dynamic.calloutTitle} tone="info"><code className="font-mono">{"{ __type: \"not-found\" }"}</code></Callout>
      </Section>

      <Section id="router" number="03" title={c.router.title} description={c.router.description}>
        <CodeBlock title="navegacao.tsx" code={snippets.routerSnippet} />
        <div className="not-prose mt-6 grid gap-x-8 sm:grid-cols-2">
          {c.router.rows.map(([api, description]) => (
            <div key={api} className="border-t border-outline py-3"><code className="font-mono text-xs font-bold text-lime">{api}</code><span className="ml-2 text-xs text-on-surface-variant">{description}</span></div>
          ))}
        </div>
      </Section>

      <Section id="navegacao" number="04" title={c.navigation.title} description={c.navigation.description}>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          {c.navigation.items.map((item, index) => (
            <FeatureCard key={item.title} icon={navigationIcons[index]} title={item.title}>{item.text}</FeatureCard>
          ))}
        </div>
      </Section>

      <Section id="404" number="05" title={c.notFound.title} description={c.notFound.description}>
        <CodeBlock title="src/pages/404.tsx" code={c.notFound.example} />
        <p>{c.notFound.text}</p>
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/server-actions" className="material-button material-button-primary px-4 py-3 text-xs">{c.notFound.next} <Icon name="arrow-right" size={14} /></a>
        <a href="/api#roteador" className="material-button material-button-secondary px-4 py-3 text-xs">{c.notFound.api}</a>
      </div>
    </SiteShell>
  );
}

export default withDocsI18n(RoutingPage, { page: "routing" });
