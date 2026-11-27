import { HandlerDemoPanel, HandlerDemoSender } from "./handler-demo-interactive.js";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const handlerName = "docs-callback-demo";
export function HandlerDemo({ labels }) {
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose my-7 overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-2",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3",
				children: [/* @__PURE__ */ _jsxs("div", {
					className: "flex items-center gap-2 text-xs font-bold text-ink",
					children: [
						/* @__PURE__ */ _jsx(Icon, {
							name: "signal",
							size: 15,
							className: "text-leaf"
						}),
						" ",
						labels.title
					]
				}), /* @__PURE__ */ _jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ _jsx("span", {
						className: "rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime",
						children: "\"hydrate\""
					}), /* @__PURE__ */ _jsxs("span", {
						className: "text-[0.65rem] text-muted",
						children: ["3 ", labels.boundaries]
					})]
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "grid gap-5 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start",
				children: [/* @__PURE__ */ _jsx(HandlerDemoSender, { labels }), /* @__PURE__ */ _jsxs("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2",
					children: [/* @__PURE__ */ _jsx(HandlerDemoPanel, {
						label: labels.primaryPanel,
						accent: true,
						labels
					}), /* @__PURE__ */ _jsx(HandlerDemoPanel, {
						label: labels.secondaryPanel,
						accent: false,
						labels
					})]
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "flex items-start gap-2 border-t border-outline bg-surface-low px-5 py-3 text-[0.68rem] leading-5 text-muted sm:px-6",
				children: [/* @__PURE__ */ _jsx(Icon, {
					name: "route",
					size: 14,
					className: "mt-0.5 shrink-0 text-leaf"
				}), /* @__PURE__ */ _jsx("p", { children: labels.explanation })]
			})
		]
	});
}

//# sourceMappingURL=handler-demo.js.map
