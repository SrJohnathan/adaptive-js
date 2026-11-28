import { CounterDemo } from "../components/counter-demo";
import { Icon, type IconName } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { Callout, FeatureCard, Pill, Section } from "../components/ui";
import { useDocsContent, withDocsI18n } from "../i18n";

const architectureMeta: { icon: IconName; tone: string }[] = [
  { icon: "server", tone: "bg-primary text-on-primary" },
  { icon: "code", tone: "text-on-surface" },
  { icon: "layers", tone: "text-on-surface" },
];

const featureMeta: { icon: IconName; href: string }[] = [
  { icon: "layers", href: "/fundamentos#hidratacao" },
  { icon: "signal", href: "/reatividade" },
  { icon: "route", href: "/roteamento" },
  { icon: "server", href: "/server-actions" },
];

const stepMeta: { href: string; icon: IconName }[] = [
  { href: "/instalacao#projeto", icon: "package" },
  { href: "/instalacao#executar", icon: "terminal" },
  { href: "/instalacao#tailwind", icon: "sparkles" },
];

function DocsPage() {
  const content = useDocsContent();
  const c = content.home;

  return (
    <SiteShell currentPath="/docs">
   

      <Section id="arquitetura" title={c.architecture.title} description={c.architecture.description}>
        <div className="not-prose grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
          {c.architecture.items.map((item, index) => (
            <div key={item.title} className="contents">
              <div className={`rounded-2xl p-5 ${architectureMeta[index].tone}`}>
                <Icon name={architectureMeta[index].icon} size={21} />
                <h3 className="mt-4 text-sm font-bold">{item.title}</h3>
                <p className={`mt-1 text-xs leading-5 ${index === 0 ? "text-lime/70" : "text-muted"}`}>{item.text}</p>
              </div>
              {index < 2 && <Icon name="arrow-right" size={18} className="mx-auto hidden text-leaf md:block" />}
            </div>
          ))}
        </div>
      </Section>

      <Section title={c.included.title} description={c.included.description}>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          {c.included.items.map((item, index) => (
            <FeatureCard key={item.title} icon={featureMeta[index].icon} title={item.title} href={featureMeta[index].href}>{item.text}</FeatureCard>
          ))}
        </div>
      </Section>

      <Section id="demonstracao" title={c.demo.title} description={c.demo.description}>
        <CounterDemo labels={content.demos.counter} />
      </Section>

      <Section title={c.local.title} description={c.local.description}>
        <div className="not-prose grid gap-4 md:grid-cols-3">
          {c.local.steps.map((item, index) => (
            <a key={item.title} href={stepMeta[index].href} className="group rounded-2xl p-5 transition-colors duration-200 ease-standard hover:bg-surface-container/60">
              <div className="flex items-center justify-between"><span className="font-mono text-xs font-bold text-leaf">0{index + 1}</span><Icon name={stepMeta[index].icon} size={18} className="text-muted group-hover:text-leaf" /></div>
              <h3 className="mt-5 text-sm font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{item.text}</p>
            </a>
          ))}
        </div>
        <Callout title={c.local.calloutTitle} tone="success">{c.local.calloutText}</Callout>
      </Section>

      <section className="not-prose overflow-hidden rounded-[2rem] border border-leaf/30 bg-primary px-6 py-10 text-white shadow-elevation-3 sm:px-10">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div><Pill tone="lime">{c.cta.pill}</Pill><h2 className="mt-4 text-3xl font-bold tracking-[-0.04em]">{c.cta.title}</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/70">{c.cta.description}</p></div>
          <a href="/instalacao" className="material-button h-12 shrink-0 bg-primary-container px-5 text-primary shadow-elevation-2 hover:bg-lime">{c.cta.button} <Icon name="arrow-right" size={16} /></a>
        </div>
      </section>
    </SiteShell>
  );
}

export default withDocsI18n(DocsPage, { page: "home" });
