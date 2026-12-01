import { CodeBlock } from "../components/code-block";
import { CounterDemo } from "../components/counter-demo";
import { HandlerDemo } from "../components/handler-demo";
import { ReactivityPlayground } from "../components/reactivity-playground";
import { SiteShell } from "../components/site-shell";
import { Callout, PageHeader, Section } from "../components/ui";
import { useDocsContent, useDocsSnippets, withDocsI18n } from "../i18n";

function ReactivityPage() {
  const snippets = useDocsSnippets();
  const content = useDocsContent();
  const c = content.reactivity;

  return (
    <SiteShell currentPath="/reatividade" toc={c.toc}>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} />

      <CounterDemo labels={content.demos.counter} />

      <Section id="signal" number="01" title={c.signal.title} description={c.signal.description}>
        <CodeBlock title="estado.tsx" code={snippets.signalSnippet} />
        <p>{c.signal.text}</p>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.signal.inputTitle}</h3>
        <p>{c.signal.inputText}</p>
        <CodeBlock title="busca.tsx" code={snippets.inputSnippet} />

        <h3 className="mt-9 text-xl font-bold text-ink">{c.signal.dynamicTitle}</h3>
        <p>{c.signal.dynamicText}</p>
        <CodeBlock title="tema.tsx" code={snippets.dynamicPropsSnippet} />
      </Section>

      <Section id="memo" number="02" title={c.memo.title} description={c.memo.description}>
        <CodeBlock title="total.tsx" code={snippets.memoSnippet} />
        <ReactivityPlayground labels={content.demos.playground} />
      </Section>

      <Section id="store" number="03" title={c.store.title} description={c.store.description}>
        <CodeBlock title="formulario.tsx" code={snippets.storeSnippet} />
        <p>{c.store.text}</p>
      </Section>

      <Section id="efeitos" number="04" title={c.effects.title} description={c.effects.description}>
        <CodeBlock title="efeitos.tsx" code={snippets.eventsSnippet} />
        <p>{c.effects.text}</p>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.effects.loopTitle}</h3>
        <p>{c.effects.loopText}</p>
        <div className="not-prose grid gap-6 lg:grid-cols-2">
          <div className="grid gap-3">
            <h4 className="text-sm font-bold text-amber-300">{c.effects.loopBadTitle}</h4>
            <CodeBlock title="viewport.tsx" code={snippets.effectLoopBadSnippet} />
          </div>
          <div className="grid gap-3">
            <h4 className="text-sm font-bold text-lime">{c.effects.loopGoodTitle}</h4>
            <CodeBlock title="viewport.tsx" code={snippets.effectLoopGoodSnippet} />
          </div>
        </div>
      </Section>

      <Section id="thunks" number="05" title={c.thunks.title} description={c.thunks.description}>
        <CodeBlock title="reatividade.tsx" code={snippets.thunkSnippet} />
        <Callout title={c.thunks.calloutTitle} tone="warning">{c.thunks.calloutText}</Callout>
        <p>{c.thunks.text}</p>
      </Section>

      <Section id="rastreamento" number="06" title={c.tracking.title} description={c.tracking.description}>
        {c.tracking.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Callout title={c.tracking.ruleTitle} tone="info">{c.tracking.rule}</Callout>
        <div className="not-prose grid gap-6 xl:grid-cols-2">
          <div className="grid gap-3">
            <h3 className="text-sm font-bold text-amber-300">{c.tracking.inactiveTitle}</h3>
            <CodeBlock title="chat.tsx" code={snippets.inactiveTrackingSnippet} />
          </div>
          <div className="grid gap-3">
            <h3 className="text-sm font-bold text-lime">{c.tracking.activeTitle}</h3>
            <CodeBlock title="chat.tsx" code={snippets.activeTrackingSnippet} />
          </div>
        </div>
      </Section>

      <Section id="props" number="07" title={c.props.title} description={c.props.description}>
        <div className="not-prose grid gap-6 xl:grid-cols-2">
          <div className="grid gap-3">
            <h3 className="text-sm font-bold text-lime">{c.props.goodTitle}</h3>
            <CodeBlock title="icon-button.tsx" code={snippets.componentPropSnippet} />
          </div>
          <div className="grid gap-3">
            <h3 className="text-sm font-bold text-amber-300">{c.props.badTitle}</h3>
            <CodeBlock title="icon-button.tsx" code={snippets.badComponentPropSnippet} />
          </div>
        </div>
        <p>{c.props.text}</p>
      </Section>

      <Section id="thunk-transform" number="08" title={c.transform.title} description={c.transform.description}>
        <CodeBlock title="counter.tsx" code={snippets.thunkTransformSnippet} />
        <p>{c.transform.text}</p>
        <div className="not-prose grid gap-8 md:grid-cols-2">
          <div className="border-t border-outline pt-5">
            <h3 className="text-sm font-bold text-lime">{c.transform.involvedTitle}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-on-surface-variant">
              {c.transform.involved.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="border-t border-outline pt-5">
            <h3 className="text-sm font-bold text-on-surface">{c.transform.preservedTitle}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-on-surface-variant">
              {c.transform.preserved.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <Callout title={c.transform.calloutTitle} tone="warning">{c.transform.calloutText}</Callout>
      </Section>

      <Section id="handlers" number="09" title={c.handlers.title} description={c.handlers.description}>
        <HandlerDemo labels={content.demos.handler} />

        <Callout title={c.handlers.calloutTitle} tone="info">
          <p>{c.handlers.calloutBroadcast}</p>
          <p className="mt-2">{c.handlers.calloutScope}</p>
        </Callout>

        <div className="not-prose grid gap-8 md:grid-cols-2">
          <div className="border-t border-outline pt-5">
            <h3 className="text-sm font-bold text-lime">{c.handlers.howTitle}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-on-surface-variant">
              {c.handlers.how.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="border-t border-outline pt-5">
            <h3 className="text-sm font-bold text-on-surface">{c.handlers.restrictionsTitle}</h3>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-on-surface-variant">
              {c.handlers.restrictions.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.handlers.updatesTitle}</h3>
        <p>{c.handlers.updatesText}</p>
        <CodeBlock title="atualizacoes.tsx" code={snippets.handlerSignalsSnippet} />

        <Callout title={c.handlers.cleanupTitle} tone="warning">{c.handlers.cleanupText}</Callout>

        <h3 className="mt-9 text-xl font-bold text-ink">{c.handlers.exampleTitle}</h3>
        <p>{c.handlers.exampleText}</p>
        <CodeBlock title="exemplo-completo.tsx" code={snippets.handlerSnippet} />
      </Section>
    </SiteShell>
  );
}

export default withDocsI18n(ReactivityPage, { page: "reactivity" });
