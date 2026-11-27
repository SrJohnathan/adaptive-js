"hydrate";

import { signal } from "@adaptive-js/web";
import { Icon, type IconName } from "./icon";

type Mode = "server" | "hydrate" | "client";

type ModeContent = {
  label: string;
  eyebrow: string;
  description: string;
  code: string;
  timing: string;
};

const modeIcons: Record<Mode, IconName> = {
  server: "server",
  hydrate: "layers",
  client: "monitor",
};

export function DirectiveDemo({ modes }: { modes: Record<Mode, ModeContent> }) {
  const [mode, setMode] = signal<Mode>("hydrate");
  const current = () => modes[mode()];

  return (
    <div className="not-prose overflow-hidden rounded-2xl border border-outline bg-surface">
      <div className="flex flex-wrap border-b border-outline bg-surface-low p-2">
        {(Object.keys(modes) as Mode[]).map((key) => (
          <button key={key} type="button" onClick={() => setMode(key)} className={() => `flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition ${mode() === key ? "bg-forest text-lime shadow-sm" : "text-muted hover:bg-surface hover:text-ink"}`}>
            <Icon name={modeIcons[key]} size={15} /> "{key}"
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="p-6 sm:p-7">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-leaf">{() => current().eyebrow}</p>
          <h3 className="mt-2 text-xl font-bold tracking-[-0.025em] text-ink">{() => current().label}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{() => current().description}</p>
          <span className="mt-5 inline-flex rounded-full border border-outline bg-paper px-2.5 py-1 font-mono text-[0.62rem] font-semibold text-muted">{() => current().timing}</span>
        </div>
        <pre className="code-scroll overflow-x-auto border-t border-outline bg-[#122d26] p-6 font-mono text-[0.73rem] leading-7 text-[#d8e8dd] lg:border-l lg:border-t-0"><code>{() => current().code}</code></pre>
      </div>
    </div>
  );
}
