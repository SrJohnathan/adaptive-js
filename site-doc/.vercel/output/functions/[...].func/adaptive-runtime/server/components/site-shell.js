import { getNavigation, getSearchEntries } from "../content/navigation.js";
import { useDocsI18n } from "../i18n.js";
import { Icon, Logo } from "./icon.js";
import { LanguageSwitcher } from "./language-switcher.js";
import { MobileNav, Sidebar } from "./mobile-nav.js";
import { SearchPalette } from "./search-palette.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function SiteShell({ currentPath, children, toc = [], minimal = false }) {
	const { t, locale } = useDocsI18n();
	const currentLocale = locale();
	const navigation = getNavigation(currentLocale);
	return /* @__PURE__ */ _jsxs("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ _jsx("a", {
				href: "#conteudo",
				className: "fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-lime transition focus:translate-y-0",
				children: t("skip")
			}),
			/* @__PURE__ */ _jsx("header", {
				className: "sticky top-0 z-40 border-b border-outline bg-paper/90 shadow-elevation-1",
				children: /* @__PURE__ */ _jsxs("div", {
					className: "mx-auto flex h-[65px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ _jsx("a", {
							href: "/",
							className: "shrink-0",
							"aria-label": t("home"),
							children: /* @__PURE__ */ _jsx(Logo, {})
						}),
						/* @__PURE__ */ _jsxs("nav", {
							className: "ml-6 hidden items-center gap-1 lg:flex",
							"aria-label": t("mainNavigation"),
							children: [
								/* @__PURE__ */ _jsx("a", {
									href: "/docs",
									className: `rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/docs" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
									children: t("docs")
								}),
								/* @__PURE__ */ _jsx("a", {
									href: "/fundamentos",
									className: `rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/fundamentos" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
									children: t("guide")
								}),
								/* @__PURE__ */ _jsx("a", {
									href: "/api",
									className: `rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/api" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
									children: "API"
								}),
								/* @__PURE__ */ _jsx("a", {
									href: "/icones",
									className: `rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/icones" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
									children: t("icons")
								}),
								/* @__PURE__ */ _jsx("a", {
									href: "/instalacao",
									className: `rounded-lg px-3 py-2 text-xs font-semibold transition duration-200 ease-standard ${currentPath === "/instalacao" ? "bg-surface-container text-lime" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
									children: t("installation")
								})
							]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-none",
							children: [
								/* @__PURE__ */ _jsx(LanguageSwitcher, {
									locale: currentLocale,
									labels: {
										language: t("language"),
										switchToPortuguese: t("switchToPortuguese"),
										switchToEnglish: t("switchToEnglish")
									}
								}),
								/* @__PURE__ */ _jsx(SearchPalette, {
									entries: getSearchEntries(currentLocale),
									labels: {
										search: t("search"),
										placeholder: t("searchPlaceholder"),
										term: t("searchTerm"),
										close: t("closeSearch"),
										noResults: t("noResults"),
										noResultsHint: t("noResultsHint"),
										footer: t("localDocs"),
										esc: t("escToClose")
									}
								}),
								/* @__PURE__ */ _jsxs("a", {
									href: "https://github.com/SrJohnathan/adaptivejs",
									target: "_blank",
									rel: "external",
									className: "hidden h-9 items-center gap-1.5 rounded-xl border border-outline bg-surface px-3 text-xs font-semibold text-on-surface shadow-elevation-1 transition duration-200 ease-standard hover:border-outline-strong hover:shadow-elevation-2 sm:flex",
									children: ["GitHub ", /* @__PURE__ */ _jsx(Icon, {
										name: "arrow-up-right",
										size: 14
									})]
								}),
								/* @__PURE__ */ _jsx(MobileNav, {
									currentPath,
									navigation,
									labels: {
										open: t("mobileOpen"),
										close: t("mobileClose"),
										navigation: t("mobileNavigation"),
										footer: t("mitExperimental")
									}
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: minimal ? "mx-auto max-w-[1440px]" : "mx-auto flex max-w-[1440px]",
				children: [!minimal && /* @__PURE__ */ _jsx("aside", {
					className: "sticky top-[65px] hidden h-[calc(100vh-65px)] w-64 shrink-0 overflow-y-auto border-r border-outline bg-paper/70 px-5 py-9 lg:block",
					children: /* @__PURE__ */ _jsx(Sidebar, {
						currentPath,
						navigation,
						labels: {
							navigation: t("documentationNavigation"),
							localPackages: t("localPackages"),
							localPackagesDescription: t("localPackagesDescription"),
							viewInstallation: t("viewInstallation")
						}
					})
				}), /* @__PURE__ */ _jsxs("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ _jsx("main", {
						id: "conteudo",
						className: "mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16",
						children: /* @__PURE__ */ _jsxs("div", {
							className: toc.length ? "xl:grid xl:grid-cols-[minmax(0,1fr)_190px] xl:gap-14" : "",
							children: [/* @__PURE__ */ _jsx("div", {
								className: "min-w-0",
								children
							}), toc.length > 0 && /* @__PURE__ */ _jsx("aside", {
								className: "relative hidden xl:block",
								children: /* @__PURE__ */ _jsxs("div", {
									className: "sticky top-28 border-l border-outline pl-5",
									children: [
										/* @__PURE__ */ _jsx("p", {
											className: "mb-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted",
											children: t("onThisPage")
										}),
										/* @__PURE__ */ _jsx("nav", {
											"aria-label": t("onThisPage"),
											className: "space-y-2.5",
											children: toc.map((item) => /* @__PURE__ */ _jsx("a", {
												href: `#${item.id}`,
												className: "block text-xs leading-5 text-muted transition hover:text-leaf",
												children: item.title
											}, item.id))
										}),
										/* @__PURE__ */ _jsxs("a", {
											href: "/instalacao",
											className: "mt-8 flex items-start gap-2.5 border-t border-outline pt-5 text-xs leading-5 text-on-surface-variant transition-colors hover:text-on-surface",
											children: [/* @__PURE__ */ _jsx(Icon, {
												name: "terminal",
												size: 16,
												className: "mt-0.5 shrink-0 text-leaf"
											}), /* @__PURE__ */ _jsx("span", { children: t("setupCard") })]
										})
									]
								})
							})]
						})
					}), /* @__PURE__ */ _jsx("footer", {
						className: "border-t border-outline",
						children: /* @__PURE__ */ _jsxs("div", {
							className: "mx-auto flex max-w-[1180px] flex-col gap-4 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12",
							children: [/* @__PURE__ */ _jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ _jsx(Logo, { compact: true }), /* @__PURE__ */ _jsx("span", { children: t("footerTagline") })]
							}), /* @__PURE__ */ _jsxs("div", {
								className: "flex items-center gap-4",
								children: [
									/* @__PURE__ */ _jsx("span", { children: "MIT" }),
									/* @__PURE__ */ _jsx("span", { children: t("experimental") }),
									/* @__PURE__ */ _jsx("a", {
										href: "/api",
										className: "font-semibold text-leaf hover:underline",
										children: t("apiReference")
									})
								]
							})]
						})
					})]
				})]
			})
		]
	});
}

//# sourceMappingURL=site-shell.js.map
