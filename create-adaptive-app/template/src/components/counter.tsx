"hydrate";

import { memo, signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);
  const double = memo(() => count() * 2);

  return (
    <section className="rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Ilha hidratada</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Contador reativo</h2>
        </div>
        <span className="rounded-full bg-emerald-950 px-3 py-1 font-mono text-xs text-lime-200">"hydrate"</span>
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => setCount((value) => value - 1)}
          className="h-12 w-12 rounded-2xl border border-emerald-950/10 text-2xl font-bold transition hover:bg-emerald-50"
          aria-label="Diminuir"
        >
          −
        </button>
        <strong className="min-w-20 text-center font-mono text-5xl tracking-tight text-emerald-950" aria-live="polite">
          {() => count()}
        </strong>
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="h-12 w-12 rounded-2xl bg-emerald-950 text-2xl font-bold text-lime-200 transition hover:bg-emerald-800"
          aria-label="Aumentar"
        >
          +
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        O dobro do valor é <span className="font-mono font-bold text-emerald-700">{() => double()}</span>.
      </p>
    </section>
  );
}
