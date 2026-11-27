import { ActionDemo } from "../components/action-demo.js";
import { CodeBlock } from "../components/code-block.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, FeatureCard, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const rpcIcons = [
	"code",
	"route",
	"server"
];
const actionDemoExample = `"server";

export async function getFrameworkSummary() {
  return {
    framework: "AdaptiveJS",
    runtime: "server action local",
    node: process.version,
    requestId: crypto.randomUUID(),
  };
}`;
function ServerActionsPage() {
	const snippets = useDocsSnippets();
	const { locale } = useDocsI18n();
	const content = useDocsContent();
	const c = content.serverActions;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/server-actions",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "definir",
				number: "01",
				title: c.define.title,
				description: c.define.description,
				children: [
					/* @__PURE__ */ _jsx("h3", {
						className: "mb-3 mt-6 text-base font-bold text-ink",
						children: c.define.folder
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "ts",
						title: "src/actions/feed.ts",
						code: snippets.actionConvention
					}),
					/* @__PURE__ */ _jsx("h3", {
						className: "mb-3 mt-7 text-base font-bold text-ink",
						children: c.define.directive
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "ts",
						title: locale() === "en" ? "src/shared/summary.ts" : "src/shared/resumo.ts",
						code: snippets.serverModule
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.define.calloutTitle,
						tone: "info",
						children: c.define.calloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "chamar",
				number: "02",
				title: c.call.title,
				description: c.call.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: locale() === "en" ? "src/components/summary.tsx" : "src/components/resumo.tsx",
					code: snippets.clientCall
				}), /* @__PURE__ */ _jsx("p", { children: c.call.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "rpc",
				number: "03",
				title: c.rpc.title,
				description: c.rpc.description,
				children: [/* @__PURE__ */ _jsx("div", {
					className: "not-prose grid gap-4 md:grid-cols-3",
					children: c.rpc.items.map((item, index) => /* @__PURE__ */ _jsx(FeatureCard, {
						icon: rpcIcons[index],
						title: item.title,
						children: item.text
					}, item.title))
				}), /* @__PURE__ */ _jsx(Callout, {
					title: c.rpc.calloutTitle,
					tone: "success",
					children: c.rpc.calloutText
				})]
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "seguranca",
				number: "04",
				title: c.security.title,
				description: c.security.description,
				children: /* @__PURE__ */ _jsx("ul", {
					className: "list-disc space-y-3 pl-5 text-sm leading-7",
					children: c.security.items.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
				})
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "demonstracao",
				number: "05",
				title: c.demo.title,
				description: c.demo.description,
				children: [/* @__PURE__ */ _jsx(ActionDemo, { labels: content.demos.action }), /* @__PURE__ */ _jsx(CodeBlock, {
					language: "ts",
					title: "src/actions/docs.ts",
					code: actionDemoExample
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/api",
					className: "inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime",
					children: [
						c.api,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14
						})
					]
				}), /* @__PURE__ */ _jsx("a", {
					href: "/instalacao",
					className: "inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink",
					children: c.back
				})]
			})
		]
	});
}
export default withDocsI18n(ServerActionsPage, {
	page: "serverActions",
	examples: { actionDemo: actionDemoExample }
});

//# sourceMappingURL=server-actions.js.map
