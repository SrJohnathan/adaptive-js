"hydrate";

import { batch, memo, signal } from "@adaptive-js/web";
import { Icon } from "./icon";

export type CounterDemoLabels = {
  title: string;
  current: string;
  double: string;
  clicks: string;
  batch: string;
  decrement: string;
  increment: string;
  reset: string;
  step: string;
};

export function CounterDemo({ labels }: { labels: CounterDemoLabels }) {
  const [count, setCount] = signal(0);
  const [step, setStep] = signal(1);
  const [clicks, setClicks] = signal(0);
  const double = memo(() => count() * 2);

  function increment() {
    batch(() => {
      setCount((value) => value + step());
      setClicks((value) => value + 1);
    });
  }

  return (
    <div className="material-card not-prose overflow-hidden rounded-2xl shadow-elevation-2">
      <div className="flex items-center justify-between border-b border-outline bg-surface-low px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="signal" size={15} className="text-leaf" /> {labels.title}</div>
        <span className="rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime">"hydrate"</span>
      </div>
      <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">{labels.current}</p>
          <div className="mt-2 flex items-baseline gap-3">
            <strong className="font-mono text-5xl font-semibold tracking-[-0.06em] text-lime">{() => count()}</strong>
            <span className="text-sm text-muted">{labels.double} <span className="font-mono font-bold text-leaf">{() => double()}</span></span>
          </div>
          <p className="mt-3 text-xs text-muted">{labels.clicks} {() => clicks()} · {labels.batch}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setCount((value) => value - step())} className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline bg-surface text-xl text-on-surface shadow-elevation-1 transition duration-200 ease-standard hover:bg-surface-container" aria-label={labels.decrement}>−</button>
          <button type="button" onClick={increment} className="material-button material-button-primary h-11 px-5"><Icon name="zap" size={15} /> {labels.increment}</button>
          <button type="button" onClick={() => { setCount(0); setClicks(0); }} className="material-button material-button-secondary h-11 px-4 text-xs">{labels.reset}</button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-outline bg-surface-low px-6 py-3">
        <span className="mr-1 text-[0.65rem] font-semibold text-muted">{labels.step}</span>
        {[1, 5, 10].map((value) => (
          <button key={value} type="button" onClick={() => setStep(value)} className={() => `rounded-lg border px-2.5 py-1 font-mono text-[0.65rem] font-bold transition duration-200 ease-standard ${step() === value ? "border-primary bg-primary text-on-primary shadow-elevation-1" : "border-outline bg-surface text-on-surface-variant hover:text-on-surface"}`}>{value}</button>
        ))}
      </div>
    </div>
  );
}
