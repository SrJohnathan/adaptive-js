"hydrate";

import { createHandler, signal, useHandler } from "@adaptive-js/web";
import type { HandlerDemoLabels } from "../content/locales";
import { Icon } from "./icon";

const handlerName = "docs-callback-demo";

export function HandlerDemoSender({ labels }: { labels: HandlerDemoLabels }) {
  const notify = useHandler<string>(handlerName);
  const [message, setMessage] = signal(labels.defaultMessage);

  function send() {
    notify(message().trim() || labels.defaultMessage);
  }

  return (
    <div className="border-t border-outline pt-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{labels.sender}</p>
        <Icon name="zap" size={16} className="text-leaf" />
      </div>
      <label className="mt-5 block text-xs font-semibold text-ink" htmlFor="callback-message">
        {labels.payload}
        <input
          id="callback-message"
          type="text"
          value={message()}
          onInput={(event) => setMessage(event.currentTarget.value)}
          placeholder={labels.messagePlaceholder}
          className="mt-2 w-full rounded-xl border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/30"
        />
      </label>
      <button type="button" onClick={send} className="material-button material-button-primary mt-4 h-11 w-full">
        <Icon name="arrow-right" size={16} /> {labels.emit}
      </button>
      <button type="button" onClick={() => notify()} className="material-button material-button-secondary mt-2 h-9 w-full text-xs">
        {labels.noPayload}
      </button>
      <div className="mt-5 rounded-xl bg-[#122d26] px-3.5 py-3 font-mono text-[0.66rem] leading-6 text-[#d8e8dd]">
        <span className="text-fuchsia-300">const</span> notify = <span className="text-sky-300">useHandler</span>(<span className="text-emerald-300">"{handlerName}"</span>);
      </div>
    </div>
  );
}

export function HandlerDemoPanel({ label, accent, labels }: { label: string; accent: boolean; labels: HandlerDemoLabels }) {
  const [message, setMessage] = signal(labels.waiting);
  const [received, setReceived] = signal(false);
  const [count, setCount] = signal(0);

  createHandler<string>(handlerName, (nextMessage) => {
    setMessage(nextMessage ?? labels.notification);
    setReceived(true);
    setCount((value) => value + 1);
  });

  return (
    <div className={`border-t p-4 transition-colors ${accent ? "border-primary bg-surface-container" : "border-outline bg-surface-low"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-ink">{label}</span>
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.58rem] font-bold ${received() ? "bg-leaf text-on-leaf" : "bg-paper text-muted"}`}>
          {() => received() ? <Icon name="check" size={11} /> : <Icon name="signal" size={11} />}
          {() => received() ? labels.received : labels.registered}
        </span>
      </div>
      <p aria-live="polite" className="mt-4 min-h-12 text-sm font-semibold leading-6 text-on-surface">{() => message()}</p>
      <p className="mt-2 text-[0.65rem] text-muted">{labels.events} <span className="font-mono font-bold text-leaf">{() => count()}</span></p>
    </div>
  );
}
