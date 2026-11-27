"hydrate";

import { batch, init, memo, signal } from "@adaptive-js/web";
import { Icon, type IconName } from "./icon";

export type ReactivityShowcaseLabels = {
  title: string;
  description: string;
  pause: string;
  play: string;
  reset: string;
  updates: string;
  signal: string;
  memo: string;
  effect: string;
  dom: string;
};

const nodes: { icon: IconName; position: string }[] = [
  { icon: "signal", position: "left-[5%] top-[12%]" },
  { icon: "layers", position: "right-[5%] top-[12%]" },
  { icon: "zap", position: "bottom-[12%] left-[5%]" },
  { icon: "monitor", position: "bottom-[12%] right-[5%]" },
];

export function ReactivityShowcase({ labels }: { labels: ReactivityShowcaseLabels }) {
  const [tick, setTick] = signal(0);
  const [running, setRunning] = signal(true);
  const [updates, setUpdates] = signal(0);
  const phase = memo(() => tick() % nodes.length);

  init(() => {
    if (!running()) return;
    const timer = setInterval(() => {
      batch(() => {
        setTick((value) => value + 1);
        setUpdates((value) => value + 1);
      });
    }, 850);
    return () => clearInterval(timer);
  });

  function reset() {
    batch(() => {
      setTick(0);
      setUpdates(0);
    });
  }

  const nodeLabels = [labels.signal, labels.memo, labels.effect, labels.dom];

  return (
    <div className="not-prose overflow-hidden rounded-[1.75rem] border border-outline bg-surface/75 shadow-elevation-3 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low/70 px-5 py-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="sparkles" size={15} className="text-leaf" /> {labels.title}</p>
          <p className="mt-1 max-w-xl text-[0.7rem] leading-5 text-muted">{labels.description}</p>
        </div>
        <span className="rounded-full border border-outline bg-surface-container px-2.5 py-1 font-mono text-[0.6rem] font-semibold text-leaf">{() => updates()} {labels.updates}</span>
      </div>

      <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
        <div className="border-b border-outline p-5 lg:border-b-0 lg:border-r sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[0.62rem] text-white/70">
            <span>signal.ts</span>
            <span className="text-lime">"hydrate"</span>
          </div>
          <pre className="code-scroll mt-5 overflow-x-auto font-mono text-[0.72rem] leading-7 text-[#d8e8dd]"><code>{`const [count, setCount] = signal(0)

const double = memo(() => count() * 2)

init(() => {
  const timer = setInterval(() => {
    setCount(value => value + 1)
  }, 850)

  return () => clearInterval(timer)
})`}</code></pre>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" aria-pressed={() => !running()} onClick={() => setRunning(!running())} className="material-button material-button-primary h-10 px-4 text-xs">
              {() => running() ? <Icon name="signal" size={14} /> : <Icon name="zap" size={14} />}
              {() => running() ? labels.pause : labels.play}
            </button>
            <button type="button" onClick={reset} className="material-button material-button-secondary h-10 px-4 text-xs">
              <Icon name="route" size={14} /> {labels.reset}
            </button>
          </div>
        </div>

        <div className="doc-grid relative min-h-[360px] overflow-hidden p-5 sm:min-h-[420px] sm:p-6">
          <div
            className="reactivity-orbit absolute left-1/2 top-1/2 h-60 w-60 rounded-full border border-leaf/15 sm:h-72 sm:w-72"
            style={{ transform: () => `translate(-50%, -50%) rotate(${tick() * 18}deg)` }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_20px_rgba(217,249,157,0.7)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-leaf/40 bg-surface/90 text-center shadow-elevation-3 sm:h-32 sm:w-32">
            <strong className="font-mono text-3xl font-semibold tracking-[-0.05em] text-lime">{() => tick()}</strong>
            <span className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-muted">{labels.signal}</span>
          </div>
          {nodes.map((node, index) => {
            const active = () => phase() === index;
            return (
              <div
                key={node.icon}
                className={() => `presentation-node absolute flex min-w-24 items-center gap-2 rounded-2xl border px-3 py-2.5 font-mono text-[0.68rem] font-bold shadow-elevation-1 ${node.position} ${active() ? "scale-105 border-leaf bg-lime text-on-leaf shadow-elevation-3" : "border-outline bg-surface/85 text-on-surface"}`}
              >
                <Icon name={node.icon} size={15} />
                <span>{nodeLabels[index]}</span>
              </div>
            );
          })}
          <div className="absolute inset-x-5 bottom-5 h-1 overflow-hidden rounded-full bg-surface-container sm:inset-x-6">
            <div className="h-full rounded-full bg-leaf transition-[width] duration-700 ease-standard" style={{ width: () => `${((phase() + 1) / nodes.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
