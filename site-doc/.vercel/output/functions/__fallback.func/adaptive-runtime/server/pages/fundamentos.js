import { CodeBlock } from "../components/code-block.js";
import { DirectiveDemo } from "../components/directive-demo.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
function FundamentalsPage() {
	const snippets = useDocsSnippets();
	const { t, locale } = useDocsI18n();
	const content = useDocsContent();
	const c = content.fundamentals;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/fundamentos",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "diretivas",
				title: c.directives.title,
				description: c.directives.description,
				children: /* @__PURE__ */ _jsx(DirectiveDemo, { modes: content.demos.directive })
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "server",
				number: "01",
				title: "\"server\"",
				description: c.server.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: locale() === "en" ? "src/actions/summary.ts" : "src/actions/resumo.ts",
					code: snippets.serverModule
				}), /* @__PURE__ */ _jsx("p", { children: c.server.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "hydrate",
				number: "02",
				title: "\"hydrate\"",
				description: c.hydrate.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "src/components/counter.tsx",
					code: snippets.counter
				}), /* @__PURE__ */ _jsx("p", { children: c.hydrate.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "client",
				number: "03",
				title: "\"client\"",
				description: c.client.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "src/components/editor.tsx",
					code: c.client.example
				}), /* @__PURE__ */ _jsx("p", { children: c.client.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "hidratacao",
				title: c.hydration.title,
				description: c.hydration.description,
				children: [/* @__PURE__ */ _jsxs("div", {
					className: "not-prose grid gap-4 md:grid-cols-3",
					children: [
						/* @__PURE__ */ _jsx(FeatureCard, {
							icon: "server",
							title: c.hydration.items[0].title,
							children: c.hydration.items[0].text
						}),
						/* @__PURE__ */ _jsx(FeatureCard, {
							icon: "code",
							title: c.hydration.items[1].title,
							children: c.hydration.items[1].text
						}),
						/* @__PURE__ */ _jsx(FeatureCard, {
							icon: "layers",
							title: c.hydration.items[2].title,
							children: c.hydration.items[2].text
						})
					]
				}), /* @__PURE__ */ _jsx(Callout, {
					title: c.hydration.calloutTitle,
					tone: "info",
					children: c.hydration.calloutText
				})]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "fronteiras",
				title: c.boundaries.title,
				description: c.boundaries.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: t("correctComposition"),
					code: c.boundaries.example
				}), /* @__PURE__ */ _jsx("ul", {
					className: "list-disc space-y-2 pl-5 text-sm leading-7",
					children: c.boundaries.items.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
				})]
			}),
			/* @__PURE__ */ _jsx(Section, {
				title: c.mixed.title,
				description: c.mixed.description,
				children: /* @__PURE__ */ _jsx(CodeBlock, {
					title: "src/pages/index.tsx",
					code: c.mixed.example
				})
			})
		]
	});
}
export default withDocsI18n(FundamentalsPage, { page: "fundamentals" });

//# sourceMappingURL=fundamentos.js.map
