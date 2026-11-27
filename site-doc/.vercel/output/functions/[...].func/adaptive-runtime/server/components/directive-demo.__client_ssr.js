import { signal } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const modeIcons = {
	server: "server",
	hydrate: "layers",
	client: "monitor"
};
export function DirectiveDemo({ modes }) {
	const [mode, setMode] = signal("hydrate");
	const current = () => modes[mode()];
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose overflow-hidden rounded-2xl border border-outline bg-surface",
		children: [/* @__PURE__ */ _jsx("div", {
			className: "flex flex-wrap border-b border-outline bg-surface-low p-2",
			children: Object.keys(modes).map((key) => /* @__PURE__ */ _jsxs("button", {
				type: "button",
				onClick: () => setMode(key),
				className: () => `flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition ${mode() === key ? "bg-forest text-lime shadow-sm" : "text-muted hover:bg-surface hover:text-ink"}`,
				children: [
					/* @__PURE__ */ _jsx(Icon, {
						name: modeIcons[key],
						size: 15
					}),
					" \"",
					key,
					"\""
				]
			}, key))
		}), /* @__PURE__ */ _jsxs("div", {
			className: "grid lg:grid-cols-2",
			children: [/* @__PURE__ */ _jsxs("div", {
				className: "p-6 sm:p-7",
				children: [
					/* @__PURE__ */ _jsx("p", {
						className: "text-[0.62rem] font-bold uppercase tracking-[0.16em] text-leaf",
						children: () => current().eyebrow
					}),
					/* @__PURE__ */ _jsx("h3", {
						className: "mt-2 text-xl font-bold tracking-[-0.025em] text-ink",
						children: () => current().label
					}),
					/* @__PURE__ */ _jsx("p", {
						className: "mt-3 text-sm leading-7 text-muted",
						children: () => current().description
					}),
					/* @__PURE__ */ _jsx("span", {
						className: "mt-5 inline-flex rounded-full border border-outline bg-paper px-2.5 py-1 font-mono text-[0.62rem] font-semibold text-muted",
						children: () => current().timing
					})
				]
			}), /* @__PURE__ */ _jsx("pre", {
				className: "code-scroll overflow-x-auto border-t border-outline bg-[#122d26] p-6 font-mono text-[0.73rem] leading-7 text-[#d8e8dd] lg:border-l lg:border-t-0",
				children: /* @__PURE__ */ _jsx("code", { children: () => current().code })
			})]
		})]
	});
}

//# sourceMappingURL=directive-demo.__client_ssr.js.map
