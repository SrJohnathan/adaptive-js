import { useDocsI18n } from "../i18n";
import type { IconName } from "./icon";
import { Icon } from "./icon";

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="mb-12 border-b border-outline pb-9">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime shadow-elevation-1">
        <span className="h-1.5 w-1.5 rounded-full bg-leaf" />{eyebrow}
      </div>
      <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">{description}</p>
    </header>
  );
}

export function Section({ id, number, title, description, children }: { id?: string; number?: string; title: string; description?: string; children?: any }) {
  return (
    <section id={id} className="doc-prose mb-14 scroll-mt-24">
      <div className="mb-5 flex items-start gap-3">
        {number && <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-outline bg-surface font-mono text-[0.68rem] font-bold text-lime shadow-elevation-1">{number}</span>}
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[1.7rem]">{title}</h2>
          {description && <p className="mt-2 text-sm leading-7 sm:text-[0.95rem]">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export function Callout({ tone = "info", title, children }: { tone?: "info" | "warning" | "success"; title: string; children: any }) {
  const styles = {
    info: "border-l-leaf bg-surface-container text-leaf",
    warning: "border-l-amber-400 bg-[#2a2113] text-amber-300",
    success: "border-l-lime bg-[#1d2a16] text-lime",
  };
  const icons: Record<string, IconName> = { info: "sparkles", warning: "zap", success: "check" };
  return (
    <div className={`my-6 flex gap-3 rounded-2xl border border-outline border-l-4 p-4 shadow-elevation-1 sm:p-5 ${styles[tone]}`}>
      <Icon name={icons[tone]} size={18} className="mt-0.5 shrink-0" />
      <div>
        <p className="text-sm font-bold text-current">{title}</p>
        <div className="mt-1 text-[0.82rem] leading-6 text-current/80">{children}</div>
      </div>
    </div>
  );
}

export function FeatureCard({ icon, title, children, href }: { icon: IconName; title: string; children: any; href?: string }) {
  const { t } = useDocsI18n();
  const content = (
    <>
      <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container text-lime shadow-elevation-1"><Icon name={icon} size={19} /></span>
      <h3 className="text-base font-bold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{children}</p>
      {href && <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-lime">{t("learnMore")} <Icon name="arrow-right" size={13} /></span>}
    </>
  );
  return href ? (
    <a href={href} className="group rounded-2xl p-6 transition-colors duration-200 ease-standard hover:bg-surface-container/60">{content}</a>
  ) : (
    <div className="rounded-2xl p-6">{content}</div>
  );
}

export function Pill({ children, tone = "green" }: { children: any; tone?: "green" | "gray" | "lime" }) {
  const styles = {
    green: "border-outline bg-surface-container text-leaf",
    gray: "border-outline bg-surface text-on-surface-variant",
    lime: "border-lime/40 bg-primary-container text-primary",
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.65rem] font-semibold ${styles[tone]}`}>{children}</span>;
}
