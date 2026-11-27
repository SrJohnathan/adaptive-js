import { getNavigation, getSearchEntries } from "../content/navigation";
import { useDocsI18n } from "../i18n";
import { Icon, Logo } from "./icon";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav, Sidebar } from "./mobile-nav";
import { SearchPalette } from "./search-palette";

export type TocItem = { id: string; title: string };

export function SiteShell({
  currentPath,
  children,
  toc = [],
  minimal = false,
}: {
  currentPath: string;
  children: any;
  toc?: TocItem[];
  minimal?: boolean;
}) {
  const { t, locale } = useDocsI18n();
  const currentLocale = locale();
  const navigation = getNavigation(currentLocale);

  return (
    <div className="min-h-screen">
      <a href="#conteudo" className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-lime transition focus:translate-y-0">{t("skip")}</a>
      <header className="sticky top-0 z-40 border-b border-outline bg-paper/90 shadow-elevation-1">
        <div className="mx-auto flex h-[65px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <a href="/" className="shrink-0" aria-label={t("home")}><Logo /></a>
          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label={t("mainNavigation")}>
            <a href="/docs" className={`rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/docs" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}>{t("docs")}</a>
            <a href="/fundamentos" className={`rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/fundamentos" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}>{t("guide")}</a>
            <a href="/api" className={`rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/api" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}>API</a>
            <a href="/icones" className={`rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/icones" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}>{t("icons")}</a>
            <a href="/instalacao" className={`rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/instalacao" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`}>{t("installation")}</a>
          </nav>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-none">
            <LanguageSwitcher
              locale={currentLocale}
              labels={{
                language: t("language"),
                switchToPortuguese: t("switchToPortuguese"),
                switchToEnglish: t("switchToEnglish"),
              }}
            />
            <SearchPalette
              entries={getSearchEntries(currentLocale)}
              labels={{
                search: t("search"),
                placeholder: t("searchPlaceholder"),
                term: t("searchTerm"),
                close: t("closeSearch"),
                noResults: t("noResults"),
                noResultsHint: t("noResultsHint"),
                footer: t("localDocs"),
                esc: t("escToClose"),
              }}
            />
            <a href="https://github.com/SrJohnathan/adaptivejs" target="_blank" rel="external" className="hidden h-9 items-center gap-1.5 rounded-xl border border-outline bg-surface px-3 text-xs font-semibold text-on-surface shadow-elevation-1 transition duration-200 ease-standard hover:border-outline-strong hover:shadow-elevation-2 sm:flex">
              GitHub <Icon name="arrow-up-right" size={14} />
            </a>
            <MobileNav
              currentPath={currentPath}
              navigation={navigation}
              labels={{
                open: t("mobileOpen"),
                close: t("mobileClose"),
                navigation: t("mobileNavigation"),
                footer: t("mitExperimental"),
              }}
            />
          </div>
        </div>
      </header>

      <div className={minimal ? "mx-auto max-w-[1440px]" : "mx-auto flex max-w-[1440px]"}>
        {!minimal && (
          <aside className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-64 shrink-0 overflow-y-auto border-r border-outline bg-paper/70 px-5 py-9 lg:block">
            <Sidebar
              currentPath={currentPath}
              navigation={navigation}
              labels={{
                navigation: t("documentationNavigation"),
                localPackages: t("localPackages"),
                localPackagesDescription: t("localPackagesDescription"),
                viewInstallation: t("viewInstallation"),
              }}
            />
          </aside>
        )}
        <div className="min-w-0 flex-1">
          <main id="conteudo" className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            <div className={toc.length ? "xl:grid xl:grid-cols-[minmax(0,1fr)_190px] xl:gap-14" : ""}>
              <div className="min-w-0">{children}</div>
              {toc.length > 0 && (
                <aside className="relative hidden xl:block">
                  <div className="sticky top-28 border-l border-outline pl-5">
                    <p className="mb-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{t("onThisPage")}</p>
                    <nav aria-label={t("onThisPage")} className="space-y-2.5">
                      {toc.map((item) => (
                        <a key={item.id} href={`#${item.id}`} className="block text-xs leading-5 text-muted transition hover:text-leaf">{item.title}</a>
                      ))}
                    </nav>
                    <a href="/instalacao" className="mt-8 flex items-start gap-2.5 border-t border-outline pt-5 text-xs leading-5 text-on-surface-variant transition-colors hover:text-on-surface">
                      <Icon name="terminal" size={16} className="mt-0.5 shrink-0 text-leaf" />
                      <span>{t("setupCard")}</span>
                    </a>
                  </div>
                </aside>
              )}
            </div>
          </main>
          <footer className="border-t border-outline">
            <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
              <div className="flex items-center gap-2.5"><Logo compact /><span>{t("footerTagline")}</span></div>
              <div className="flex items-center gap-4"><span>MIT</span><span>{t("experimental")}</span><a href="/api" className="font-semibold text-leaf hover:underline">{t("apiReference")}</a></div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
