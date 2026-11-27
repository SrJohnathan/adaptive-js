import { ActionDemo } from "../components/action-demo";
import { CodeBlock } from "../components/code-block";
import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n";

const rpcIcons = ["code", "route", "server"] as const;

const actionDemoExample = `"server";

export async function getFrameworkSummary() {
  return {
    framework: "AdaptiveJS",
    runtime: "server action local",
    node: process.version,
    requestId: crypto.randomUUID(),
  };
}`;

function ServerActionsPage() {
  const snippets = useDocsSnippets();
  const { locale } = useDocsI18n();
  const content = useDocsContent();
  const c = content.serverActions;

  return (
    <SiteShell currentPath="/server-actions" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <Section id="definir" number="01" title={c.define.title} description={c.define.description}>
        <h3 className="mb-3 mt-6 text-base font-bold text-ink">{c.define.folder}</h3>
        <CodeBlock language="ts" title="src/actions/feed.ts" code={snippets.actionConvention} />
        <h3 className="mb-3 mt-7 text-base font-bold text-ink">{c.define.directive}</h3>
        <CodeBlock language="ts" title={locale() === "en" ? "src/shared/summary.ts" : "src/shared/resumo.ts"} code={snippets.serverModule} />
        <Callout title={c.define.calloutTitle} tone="info">{c.define.calloutText}</Callout>
      </Section>

      <Section id="chamar" number="02" title={c.call.title} description={c.call.description}>
        <CodeBlock title={locale() === "en" ? "src/components/summary.tsx" : "src/components/resumo.tsx"} code={snippets.clientCall} />
        <p>{c.call.text}</p>
      </Section>

      <Section id="rpc" number="03" title={c.rpc.title} description={c.rpc.description}>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          {c.rpc.items.map((item, index) => (
            <FeatureCard key={item.title} icon={rpcIcons[index]} title={item.title}>{item.text}</FeatureCard>
          ))}
        </div>
        <Callout title={c.rpc.calloutTitle} tone="success">{c.rpc.calloutText}</Callout>
      </Section>

      <Section id="seguranca" number="04" title={c.security.title} description={c.security.description}>
        <ul className="list-disc space-y-3 pl-5 text-sm leading-7">
          {c.security.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="demonstracao" number="05" title={c.demo.title} description={c.demo.description}>
        <ActionDemo labels={content.demos.action} />
        <CodeBlock language="ts" title="src/actions/docs.ts" code={actionDemoExample} />
      </Section>

      <div className="not-prose flex flex-wrap gap-3">
        <a href="/api" className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime">{c.api} <Icon name="arrow-right" size={14} /></a>
        <a href="/instalacao" className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink">{c.back}</a>
      </div>
    </SiteShell>
  );
}

export default withDocsI18n(ServerActionsPage, {
  page: "serverActions",
  examples: { actionDemo: actionDemoExample },
});
