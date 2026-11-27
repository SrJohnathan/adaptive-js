import { CodeBlock } from "../components/code-block.js";
import { CounterDemo } from "../components/counter-demo.js";
import { HandlerDemo } from "../components/handler-demo.js";
import { ReactivityPlayground } from "../components/reactivity-playground.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
function ReactivityPage() {
	const snippets = useDocsSnippets();
	const content = useDocsContent();
	const c = content.reactivity;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/reatividade",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsx(CounterDemo, { labels: content.demos.counter }),
			/* @__PURE__ */ _jsxs(Section, {
				id: "signal",
				number: "01",
				title: c.signal.title,
				description: c.signal.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "estado.tsx",
					code: snippets.signalSnippet
				}), /* @__PURE__ */ _jsx("p", { children: c.signal.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "memo",
				number: "02",
				title: c.memo.title,
				description: c.memo.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "total.tsx",
					code: snippets.memoSnippet
				}), /* @__PURE__ */ _jsx(ReactivityPlayground, { labels: content.demos.playground })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "store",
				number: "03",
				title: c.store.title,
				description: c.store.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "formulario.tsx",
					code: snippets.storeSnippet
				}), /* @__PURE__ */ _jsx("p", { children: c.store.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "efeitos",
				number: "04",
				title: c.effects.title,
				description: c.effects.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					title: "efeitos.tsx",
					code: snippets.eventsSnippet
				}), /* @__PURE__ */ _jsx("p", { children: c.effects.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "thunks",
				number: "05",
				title: c.thunks.title,
				description: c.thunks.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "reatividade.tsx",
						code: snippets.thunkSnippet
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.thunks.calloutTitle,
						tone: "warning",
						children: c.thunks.calloutText
					}),
					/* @__PURE__ */ _jsx("p", { children: c.thunks.text })
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "thunk-transform",
				number: "06",
				title: c.transform.title,
				description: c.transform.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "counter.tsx",
						code: snippets.thunkTransformSnippet
					}),
					/* @__PURE__ */ _jsx("p", { children: c.transform.text }),
					/* @__PURE__ */ _jsxs("div", {
						className: "not-prose grid gap-8 md:grid-cols-2",
						children: [/* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-5",
							children: [/* @__PURE__ */ _jsx("h3", {
								className: "text-sm font-bold text-lime",
								children: c.transform.involvedTitle
							}), /* @__PURE__ */ _jsx("ul", {
								className: "mt-3 space-y-2 text-xs leading-6 text-on-surface-variant",
								children: c.transform.involved.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
							})]
						}), /* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-5",
							children: [/* @__PURE__ */ _jsx("h3", {
								className: "text-sm font-bold text-on-surface",
								children: c.transform.preservedTitle
							}), /* @__PURE__ */ _jsx("ul", {
								className: "mt-3 space-y-2 text-xs leading-6 text-on-surface-variant",
								children: c.transform.preserved.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
							})]
						})]
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.transform.calloutTitle,
						tone: "warning",
						children: c.transform.calloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "handlers",
				number: "07",
				title: c.handlers.title,
				description: c.handlers.description,
				children: [
					/* @__PURE__ */ _jsx(HandlerDemo, { labels: content.demos.handler }),
					/* @__PURE__ */ _jsxs(Callout, {
						title: c.handlers.calloutTitle,
						tone: "info",
						children: [/* @__PURE__ */ _jsx("p", { children: c.handlers.calloutBroadcast }), /* @__PURE__ */ _jsx("p", {
							className: "mt-2",
							children: c.handlers.calloutScope
						})]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "not-prose grid gap-8 md:grid-cols-2",
						children: [/* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-5",
							children: [/* @__PURE__ */ _jsx("h3", {
								className: "text-sm font-bold text-lime",
								children: c.handlers.howTitle
							}), /* @__PURE__ */ _jsx("ul", {
								className: "mt-3 space-y-2 text-xs leading-6 text-on-surface-variant",
								children: c.handlers.how.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
							})]
						}), /* @__PURE__ */ _jsxs("div", {
							className: "border-t border-outline pt-5",
							children: [/* @__PURE__ */ _jsx("h3", {
								className: "text-sm font-bold text-on-surface",
								children: c.handlers.restrictionsTitle
							}), /* @__PURE__ */ _jsx("ul", {
								className: "mt-3 space-y-2 text-xs leading-6 text-on-surface-variant",
								children: c.handlers.restrictions.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
							})]
						})]
					}),
					/* @__PURE__ */ _jsx("h3", {
						className: "mt-9 text-xl font-bold text-ink",
						children: c.handlers.updatesTitle
					}),
					/* @__PURE__ */ _jsx("p", { children: c.handlers.updatesText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "atualizacoes.tsx",
						code: snippets.handlerSignalsSnippet
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.handlers.cleanupTitle,
						tone: "warning",
						children: c.handlers.cleanupText
					}),
					/* @__PURE__ */ _jsx("h3", {
						className: "mt-9 text-xl font-bold text-ink",
						children: c.handlers.exampleTitle
					}),
					/* @__PURE__ */ _jsx("p", { children: c.handlers.exampleText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "exemplo-completo.tsx",
						code: snippets.handlerSnippet
					})
				]
			})
		]
	});
}
export default withDocsI18n(ReactivityPage, { page: "reactivity" });

//# sourceMappingURL=reatividade.js.map
