"hydrate";

import { batch, memo, signal, store } from "@adaptive-js/web";
import { Icon } from "./icon";

export type ReactivityPlaygroundLabels = {
  title: string;
  updates: string;
  decrement: string;
  increment: string;
  subtotal: string;
  discount: string;
  total: string;
  apply: string;
  remove: string;
  name: string;
  email: string;
  preview: string;
  guest: string;
  enterEmail: string;
};

export function ReactivityPlayground({ labels }: { labels: ReactivityPlaygroundLabels }) {
  const [price, setPrice] = signal(120);
  const [quantity, setQuantity] = signal(2);
  const [coupon, setCoupon] = signal(false);
  const [updates, setUpdates] = signal(0);
  const form = store({ nome: "Ada", email: "ada@example.com" });
  const [name, setName] = form.nome;
  const [email, setEmail] = form.email;
  const subtotal = memo(() => price() * quantity());
  const total = memo(() => coupon() ? subtotal() * 0.9 : subtotal());

  function changeQuantity(next: number) {
    batch(() => {
      setQuantity(Math.max(1, Math.min(9, next)));
      setUpdates((value) => value + 1);
    });
  }

  return (
    <div className="not-prose overflow-hidden rounded-2xl border border-outline bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-ink"><Icon name="sparkles" size={15} className="text-leaf" /> {labels.title}</div>
        <span className="font-mono text-[0.62rem] text-muted">{() => updates()} {labels.updates}</span>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-outline p-6 lg:border-b-0 lg:border-r">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">signal + memo + batch</p>
          <div className="mt-5 flex items-center gap-3">
            <button type="button" onClick={() => changeQuantity(quantity() - 1)} className="h-9 w-9 rounded-lg border border-outline text-lg text-ink hover:bg-paper" aria-label={labels.decrement}>−</button>
            <span className="w-8 text-center font-mono text-lg font-bold text-on-surface">{() => quantity()}</span>
            <button type="button" onClick={() => changeQuantity(quantity() + 1)} className="h-9 w-9 rounded-lg border border-outline text-lg text-ink hover:bg-paper" aria-label={labels.increment}>+</button>
            <span className="ml-2 text-xs text-muted">× R$ {() => price()}</span>
          </div>
          <div className="mt-6 space-y-2 rounded-xl bg-paper p-4 font-mono text-xs">
            <div className="flex justify-between text-muted"><span>{labels.subtotal}</span><span>{() => subtotal().toFixed(2)}</span></div>
            <div className="flex justify-between text-muted"><span>{labels.discount}</span><span>{() => coupon() ? "10%" : "—"}</span></div>
            <div className="flex justify-between border-t border-outline pt-2 text-sm font-bold text-on-surface"><span>{labels.total}</span><span>R$ {() => total().toFixed(2)}</span></div>
          </div>
          <button type="button" onClick={() => setCoupon(!coupon())} className={() => `mt-4 rounded-lg border px-3 py-2 text-xs font-bold transition ${coupon() ? "border-leaf bg-leaf text-on-leaf" : "border-outline bg-surface text-muted hover:text-ink"}`}>{() => coupon() ? labels.remove : labels.apply}</button>
        </div>
        <div className="p-6">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">store</p>
          <div className="mt-5 space-y-4">
            <label className="block text-xs font-semibold text-ink">{labels.name}<input value={name()} onInput={(event) => setName(event.currentTarget.value)} className="mt-1.5 w-full rounded-xl border border-outline bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf" /></label>
            <label className="block text-xs font-semibold text-ink">{labels.email}<input type="email" value={email()} onInput={(event) => setEmail(event.currentTarget.value)} className="mt-1.5 w-full rounded-xl border border-outline bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf" /></label>
          </div>
          <div className="mt-5 rounded-xl border border-leaf/15 bg-surface-container p-4 text-xs leading-6 text-on-surface">
            {labels.preview} <strong>{() => name() || labels.guest}</strong><br />
            <span className="break-all text-leaf">{() => email() || labels.enterEmail}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
