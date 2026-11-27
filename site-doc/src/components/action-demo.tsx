"hydrate";

import { signal } from "@adaptive-js/web";
import { getFrameworkSummary, type FrameworkSummary } from "../actions/docs";
import type { ActionDemoLabels } from "../content/locales";
import { Icon } from "./icon";

export function ActionDemo({ labels }: { labels: ActionDemoLabels }) {
  const [result, setResult] = signal<FrameworkSummary | null>(null);
  const [loading, setLoading] = signal(false);
  const [error, setError] = signal("");

  async function run() {
    setLoading(true);
    setError("");
    try {
      setResult(await getFrameworkSummary());
    } catch {
      setError(labels.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="not-prose overflow-hidden rounded-2xl border border-outline bg-surface">
      <div className="flex items-center justify-between border-b border-outline bg-surface-low px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="server" size={15} className="text-leaf" /> {labels.title}</div>
        <span className="font-mono text-[0.62rem] text-muted">POST /_action</span>
      </div>
      <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
        <button type="button" onClick={run} disabled={() => loading()} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-lime transition hover:bg-[#205447] disabled:cursor-wait disabled:opacity-60">
          <Icon name="zap" size={15} />{() => loading() ? labels.running : labels.run}
        </button>
        <div className="min-h-[76px] rounded-xl border border-outline bg-paper p-4">
          {() => error() ? (
            <p className="text-xs leading-6 text-red-300">{error()}</p>
          ) : result() ? (
            <dl className="grid gap-1.5 font-mono text-[0.68rem]">
              <div className="flex gap-2"><dt className="text-muted">framework:</dt><dd className="font-semibold text-on-surface">{result()!.framework}</dd></div>
              <div className="flex gap-2"><dt className="text-muted">runtime:</dt><dd className="text-leaf">{labels.runtime}</dd></div>
              <div className="flex gap-2"><dt className="text-muted">node:</dt><dd className="text-ink">{result()!.node}</dd></div>
            </dl>
          ) : (
            <p className="text-xs leading-6 text-muted">{labels.idle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
