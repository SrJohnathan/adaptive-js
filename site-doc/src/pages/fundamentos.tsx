import { CodeBlock } from "../components/code-block";
import { DirectiveDemo } from "../components/directive-demo";
import { LayerDiagram } from "../components/layer-diagram";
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

      <Section id="modelo" title={c.model.title} description={c.model.description}>
        {c.model.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </Section>

      <Section id="camadas" title={c.layers.title} description={c.layers.description}>
        <h3 className="text-xl font-bold text-ink">{c.directives.title}</h3>
        <p>{c.directives.description}</p>
        <DirectiveDemo modes={content.demos.directive} />

        <h3 className="mt-9 text-xl font-bold text-ink">{c.layers.diagramTitle}</h3>
        <LayerDiagram layers={c.layers.layers} label={c.layers.diagramLabel} />
        <p>{c.layers.intro}</p>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.layers.flowTitle}</h3>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-7">
          {c.layers.steps.map((step) => (
            <li key={step.title}><strong className="text-ink">{step.title}.</strong> {step.text}</li>
          ))}
        </ol>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.layers.islandsTitle}</h3>
        <p>{c.layers.islandsText}</p>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          {c.layers.islands.map((item, index) => (
            <FeatureCard
              key={item.title}
              icon={(["layers", "signal", "zap"] as const)[index]}
              title={item.title}
            >
              {item.text}
            </FeatureCard>
          ))}
        </div>

        <Callout title={c.layers.calloutTitle} tone="info">{c.layers.calloutText}</Callout>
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

      <Section id="combinacoes" title={c.combinations.title} description={c.combinations.description}>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          {c.combinations.items.map((item, index) => (
            <FeatureCard
              key={item.title}
              icon={(["layers", "code", "server"] as const)[index]}
              title={item.title}
            >
              {item.text}
            </FeatureCard>
          ))}
        </div>
        <p>{c.combinations.text}</p>
      </Section>

      <Section title={c.mixed.title} description={c.mixed.description}>
        <CodeBlock title="src/pages/index.tsx" code={c.mixed.example} />
      </Section>

      <Section id="regra" title={c.rule.title} description={c.rule.description}>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-7">
          {c.rule.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Callout title={c.rule.calloutTitle} tone="success">{c.rule.text}</Callout>
      </Section>
    </SiteShell>
  );
}

export default withDocsI18n(FundamentalsPage, { page: "fundamentals" });
