import { CodeBlock } from "../components/code-block.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const navigationIcons = [
	"route",
	"code",
	"monitor"
];
function RoutingPage() {
	const snippets = useDocsSnippets();
	const c = useDocsContent().routing;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/roteamento",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "arquivos",
				number: "01",
				title: c.files.title,
				description: c.files.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					language: "bash",
					title: "src/pages",
					code: snippets.fileRoutes
				}), /* @__PURE__ */ _jsx("p", { children: c.files.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "dinamicas",
				number: "02",
				title: c.dynamic.title,
				description: c.dynamic.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "src/pages/blog/[slug].tsx",
					code: snippets.dynamicRoute
				}), /* @__PURE__ */ _jsx(Callout, {
					title: c.dynamic.calloutTitle,
					tone: "info",
					children: /* @__PURE__ */ _jsx("code", {
						className: "font-mono",
						children: "{ __type: \"not-found\" }"
					})
				})]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "router",
				number: "03",
				title: c.router.title,
				description: c.router.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "navegacao.tsx",
					code: snippets.routerSnippet
				}), /* @__PURE__ */ _jsx("div", {
					className: "not-prose mt-6 grid gap-x-8 sm:grid-cols-2",
					children: c.router.rows.map(([api, description]) => /* @__PURE__ */ _jsxs("div", {
						className: "border-t border-outline py-3",
						children: [/* @__PURE__ */ _jsx("code", {
							className: "font-mono text-xs font-bold text-lime",
							children: api
						}), /* @__PURE__ */ _jsx("span", {
							className: "ml-2 text-xs text-on-surface-variant",
							children: description
						})]
					}, api))
				})]
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "navegacao",
				number: "04",
				title: c.navigation.title,
				description: c.navigation.description,
				children: /* @__PURE__ */ _jsx("div", {
					className: "not-prose grid gap-4 md:grid-cols-3",
					children: c.navigation.items.map((item, index) => /* @__PURE__ */ _jsx(FeatureCard, {
						icon: navigationIcons[index],
						title: item.title,
						children: item.text
					}, item.title))
				})
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "404",
				number: "05",
				title: c.notFound.title,
				description: c.notFound.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "src/pages/404.tsx",
					code: c.notFound.example
				}), /* @__PURE__ */ _jsx("p", { children: c.notFound.text })]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/server-actions",
					className: "material-button material-button-primary px-4 py-3 text-xs",
					children: [
						c.notFound.next,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14
						})
					]
				}), /* @__PURE__ */ _jsx("a", {
					href: "/api#roteador",
					className: "material-button material-button-secondary px-4 py-3 text-xs",
					children: c.notFound.api
				})]
			})
		]
	});
}
export default withDocsI18n(RoutingPage, { page: "routing" });

//# sourceMappingURL=roteamento.js.map
