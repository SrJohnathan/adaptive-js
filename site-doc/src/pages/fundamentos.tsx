import { CodeBlock } from "../components/code-block";
import { DirectiveDemo } from "../components/directive-demo";
import { SiteShell } from "../components/site-shell";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n";

function FundamentalsPage() {
  const snippets = useDocsSnippets();
  const { t, locale } = useDocsI18n();
  const content = useDocsContent();
  const c = content.fundamentals;

  return (
    <SiteShell currentPath="/fundamentos" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Section id="diretivas" title={c.directives.title} description={c.directives.description}>
        <DirectiveDemo modes={content.demos.directive} />
      </Section>

      <Section id="server" number="01" title={'"server"'} description={c.server.description}>
        <CodeBlock title={locale() === "en" ? "src/actions/summary.ts" : "src/actions/resumo.ts"} code={snippets.serverModule} />
        <p>{c.server.text}</p>
      </Section>

      <Section id="hydrate" number="02" title={'"hydrate"'} description={c.hydrate.description}>
        <CodeBlock title="src/components/counter.tsx" code={snippets.counter} />
        <p>{c.hydrate.text}</p>
      </Section>

      <Section id="client" number="03" title={'"client"'} description={c.client.description}>
        <CodeBlock title="src/components/editor.tsx" code={c.client.example} />
        <p>{c.client.text}</p>
      </Section>

      <Section id="hidratacao" title={c.hydration.title} description={c.hydration.description}>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          <FeatureCard icon="server" title={c.hydration.items[0].title}>{c.hydration.items[0].text}</FeatureCard>
          <FeatureCard icon="code" title={c.hydration.items[1].title}>{c.hydration.items[1].text}</FeatureCard>
          <FeatureCard icon="layers" title={c.hydration.items[2].title}>{c.hydration.items[2].text}</FeatureCard>
        </div>
        <Callout title={c.hydration.calloutTitle} tone="info">{c.hydration.calloutText}</Callout>
      </Section>

      <Section id="fronteiras" title={c.boundaries.title} description={c.boundaries.description}>
        <CodeBlock title={t("correctComposition")} code={c.boundaries.example} />
        <ul className="list-disc space-y-2 pl-5 text-sm leading-7">
          {c.boundaries.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section title={c.mixed.title} description={c.mixed.description}>
        <CodeBlock title="src/pages/index.tsx" code={c.mixed.example} />
      </Section>
    </SiteShell>
  );
}

export default withDocsI18n(FundamentalsPage, { page: "fundamentals" });
