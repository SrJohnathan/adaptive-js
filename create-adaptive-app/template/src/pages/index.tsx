import Counter from "../components/counter";

/**
 * Metadados de compartilhamento da home.
 * O AdaptiveJS injeta estas tags no <head> (via <!--adaptive-head-->):
 * title, description, og:* e twitter:*.
 * Para usar imagem, coloque o arquivo em public/og-image.png e adicione
 * `image: "/og-image.png"` (ou a URL absoluta) nos dois objetos abaixo.
 */
export const metadata = {
  title: "__APP_NAME__ · AdaptiveJS",
  description:
    "Aplicação AdaptiveJS com SSR, hidratação DOM-first, reatividade granular e Tailwind 4.",
  siteName: "__APP_NAME__",
  locale: "pt_BR",
  type: "website",
  openGraph: {
    title: "__APP_NAME__ · AdaptiveJS",
    description:
      "Aplicação AdaptiveJS com SSR, hidratação DOM-first, reatividade granular e Tailwind 4.",
    siteName: "__APP_NAME__",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "__APP_NAME__ · AdaptiveJS",
    description:
      "Aplicação AdaptiveJS com SSR, hidratação DOM-first, reatividade granular e Tailwind 4.",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f6f7f2] px-5 py-10 text-[#17231d] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-lg font-bold tracking-tight text-emerald-950">__APP_NAME__</a>
          <span className="rounded-full border border-emerald-950/10 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
            AdaptiveJS + Tailwind 4
          </span>
        </header>

        <section className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">SSR · DOM-first · TypeScript</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-emerald-950 sm:text-6xl">
              Seu projeto já começa renderizado no servidor.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Esta página veio do SSR. O contador ao lado é uma ilha <code className="font-mono text-emerald-700">"hydrate"</code> que conecta eventos e sinais ao DOM existente.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
              <span className="rounded-xl border border-emerald-950/10 bg-white px-3 py-2">src/pages define as rotas</span>
              <span className="rounded-xl border border-emerald-950/10 bg-white px-3 py-2">public/styles.css carrega o Tailwind</span>
              <span className="rounded-xl border border-emerald-950/10 bg-white px-3 py-2">signal atualiza sem VDOM global</span>
            </div>
          </div>

          <Counter />
        </section>

        <footer className="mt-14 border-t border-emerald-950/10 pt-6 text-sm text-slate-500">
          Edite <code className="font-mono text-emerald-700">src/pages/index.tsx</code> e execute <code className="font-mono text-emerald-700">npm run dev</code>.
        </footer>
      </div>
    </main>
  );
}
