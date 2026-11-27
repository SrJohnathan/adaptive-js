import { HandlerDemoPanel, HandlerDemoSender } from "./handler-demo-interactive";
import { Icon } from "./icon";
import type { HandlerDemoLabels } from "../content/locales";

const handlerName = "docs-callback-demo";

export function HandlerDemo({ labels }: { labels: HandlerDemoLabels }) {
  return (
    <div className="not-prose my-7 overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="signal" size={15} className="text-leaf" /> {labels.title}</div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime">"hydrate"</span>
          <span className="text-[0.65rem] text-muted">3 {labels.boundaries}</span>
        </div>
      </div>
      <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <HandlerDemoSender labels={labels} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <HandlerDemoPanel label={labels.primaryPanel} accent={true} labels={labels} />
          <HandlerDemoPanel label={labels.secondaryPanel} accent={false} labels={labels} />
        </div>
      </div>
      <div className="flex items-start gap-2 border-t border-outline bg-surface-low px-5 py-3 text-[0.68rem] leading-5 text-muted sm:px-6">
        <Icon name="route" size={14} className="mt-0.5 shrink-0 text-leaf" />
        <p>{labels.explanation}</p>
      </div>
    </div>
  );
}
