import { CodeBlock } from "../components/code-block.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
function ApiPage() {
	const snippets = useDocsSnippets();
	const { t } = useDocsI18n();
	const c = useDocsContent().api;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/api",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsx(Callout, {
				title: c.importCalloutTitle,
				tone: "info",
				children: c.importCalloutText
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "runtime",
				number: "01",
				title: c.runtime.title,
				description: c.runtime.description,
				children: /* @__PURE__ */ _jsx(ApiTable, {
					rows: c.runtimeApi,
					firstLabel: c.apiLabel,
					secondLabel: c.descriptionLabel
				})
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "roteador",
				number: "02",
				title: c.router.title,
				description: c.router.description,
				children: [/* @__PURE__ */ _jsx(ApiTable, {
					rows: c.routerApi,
					firstLabel: c.apiLabel,
					secondLabel: c.descriptionLabel
				}), /* @__PURE__ */ _jsx(CodeBlock, {
					title: t("reactiveReadingExample"),
					code: `const router = useRouter();

<p>{() => router.pathname()}</p>
<p>{() => JSON.stringify(router.query())}</p>`
				})]
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "pacotes",
				number: "03",
				title: c.packagesSection.title,
				description: c.packagesSection.description,
				children: /* @__PURE__ */ _jsx(ApiTable, {
					rows: c.packages,
					firstLabel: c.packageLabel,
					secondLabel: c.responsibilityLabel
				})
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "ferramentas",
				number: "04",
				title: c.tools.title,
				description: c.tools.description,
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "not-prose grid gap-8 sm:grid-cols-2",
						children: [/* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-4",
							children: [/* @__PURE__ */ _jsx("code", {
								className: "font-mono text-xs font-bold text-lime",
								children: "adaptive dev ."
							}), /* @__PURE__ */ _jsx("p", {
								className: "mt-2 text-xs leading-6 text-on-surface-variant",
								children: c.tools.dev
							})]
						}), /* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-4",
							children: [/* @__PURE__ */ _jsx("code", {
								className: "font-mono text-xs font-bold text-lime",
								children: "adaptive build ."
							}), /* @__PURE__ */ _jsx("p", {
								className: "mt-2 text-xs leading-6 text-on-surface-variant",
								children: c.tools.build
							})]
						})]
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.tools.calloutTitle,
						tone: "warning",
						children: c.tools.calloutText
					}),
					/* @__PURE__ */ _jsx("p", { children: c.tools.transform }),
					/* @__PURE__ */ _jsx("p", { children: c.tools.config }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "ts",
						title: "adaptive.config.ts",
						code: snippets.adaptiveConfig
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "metadados",
				number: "05",
				title: c.metadata.title,
				description: c.metadata.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "ts",
						title: "src/pages/index.tsx",
						code: c.metadata.code
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "not-prose my-6 border-t border-outline",
						children: [/* @__PURE__ */ _jsx("p", {
							className: "mb-3 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant",
							children: "AdaptiveMetadataContext"
						}), /* @__PURE__ */ _jsx("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: c.metadata.context.map(([name, description]) => /* @__PURE__ */ _jsxs("div", {
								className: "border-t border-outline pt-4",
								children: [/* @__PURE__ */ _jsx("code", {
									className: "font-mono text-xs font-semibold text-lime",
									children: name
								}), /* @__PURE__ */ _jsx("p", {
									className: "mt-2 text-xs leading-6 text-on-surface-variant",
									children: description
								})]
							}, name))
						})]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "not-prose my-6 border-t border-outline",
						children: [/* @__PURE__ */ _jsx("p", {
							className: "mb-3 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant",
							children: "AdaptiveMetadata fields"
						}), /* @__PURE__ */ _jsxs("div", {
							className: "not-prose my-6 border-t border-outline",
							children: [/* @__PURE__ */ _jsxs("div", {
								className: "hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-on-surface-variant sm:grid",
								children: [/* @__PURE__ */ _jsx("span", { children: "Title" }), /* @__PURE__ */ _jsx("span", { children: "Description" })]
							}), c.metadata.fields.map(([name, description]) => /* @__PURE__ */ _jsxs("div", {
								className: "grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline",
								children: [/* @__PURE__ */ _jsx("code", {
									className: "font-mono text-[0.72rem] font-semibold text-lime",
									children: name
								}), /* @__PURE__ */ _jsx("span", {
									className: "text-xs leading-6 text-on-surface-variant",
									children: description
								})]
							}, name))]
						})]
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.metadata.calloutTitle,
						tone: "info",
						children: c.metadata.callout
					}),
					/* @__PURE__ */ _jsx("p", {
						className: "text-xs leading-6 text-on-surface-variant",
						children: c.metadata.html
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/instalacao",
					className: "material-button material-button-primary px-4 py-3 text-xs",
					children: [
						c.tools.setup,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14
						})
					]
				}), /* @__PURE__ */ _jsx("a", {
					href: "/docs",
					className: "material-button material-button-secondary px-4 py-3 text-xs",
					children: c.tools.home
				})]
			})
		]
	});
}
function ApiTable({ rows, firstLabel, secondLabel }) {
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose my-6 border-t border-outline",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-on-surface-variant sm:grid",
			children: [/* @__PURE__ */ _jsx("span", { children: firstLabel }), /* @__PURE__ */ _jsx("span", { children: secondLabel })]
		}), rows.map(([name, description]) => /* @__PURE__ */ _jsxs("div", {
			className: "grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline",
			children: [/* @__PURE__ */ _jsx("code", {
				className: "font-mono text-[0.72rem] font-semibold text-lime",
				children: name
			}), /* @__PURE__ */ _jsx("span", {
				className: "text-xs leading-6 text-on-surface-variant",
				children: description
			})]
		}, name))]
	});
}
export default withDocsI18n(ApiPage, { page: "api" });

//# sourceMappingURL=api.js.map
