import { Icon } from "../components/icon";
import { SiteShell } from "../components/site-shell";
import { useDocsContent, withDocsI18n } from "../i18n";

function NotFoundPage() {
  const c = useDocsContent().notFound;

  return (
    <SiteShell currentPath="">
      <section className="doc-grid flex min-h-[65vh] items-center justify-center rounded-[2rem] border border-outline bg-surface-container px-6 py-16 text-center">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-leaf">HTTP 404</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-ink sm:text-5xl">{c.title}</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">{c.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/" className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-lime">{c.home} <Icon name="arrow-right" size={15} /></a>
            <a href="/api" className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-5 py-3 text-sm font-bold text-ink">{c.api}</a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

export default withDocsI18n(NotFoundPage, { page: "notFound", status: 404 });
