import { signal } from "@adaptive-js/web";
import { getFrameworkSummary } from "../actions/docs.js";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function ActionDemo({ labels }) {
	const [result, setResult] = signal(null);
	const [loading, setLoading] = signal(false);
	const [error, setError] = signal("");
	async function run() {
		setLoading(true);
		setError("");
		try {
			setResult(await getFrameworkSummary());
		} catch {
			setError(labels.error);
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose overflow-hidden rounded-2xl border border-outline bg-surface",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "flex items-center justify-between border-b border-outline bg-surface-low px-5 py-3",
			children: [/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center gap-2 text-xs font-bold text-ink",
				children: [
					/* @__PURE__ */ _jsx(Icon, {
						name: "server",
						size: 15,
						className: "text-leaf"
					}),
					" ",
					labels.title
				]
			}), /* @__PURE__ */ _jsx("span", {
				className: "font-mono text-[0.62rem] text-muted",
				children: "POST /_action"
			})]
		}), /* @__PURE__ */ _jsxs("div", {
			className: "grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center",
			children: [/* @__PURE__ */ _jsxs("button", {
				type: "button",
				onClick: run,
				disabled: () => loading(),
				className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-lime transition hover:bg-[#205447] disabled:cursor-wait disabled:opacity-60",
				children: [/* @__PURE__ */ _jsx(Icon, {
					name: "zap",
					size: 15
				}), () => loading() ? labels.running : labels.run]
			}), /* @__PURE__ */ _jsx("div", {
				className: "min-h-[76px] rounded-xl border border-outline bg-paper p-4",
				children: () => error() ? /* @__PURE__ */ _jsx("p", {
					className: "text-xs leading-6 text-red-300",
					children: error()
				}) : result() ? /* @__PURE__ */ _jsxs("dl", {
					className: "grid gap-1.5 font-mono text-[0.68rem]",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ _jsx("dt", {
								className: "text-muted",
								children: "framework:"
							}), /* @__PURE__ */ _jsx("dd", {
								className: "font-semibold text-on-surface",
								children: result().framework
							})]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ _jsx("dt", {
								className: "text-muted",
								children: "runtime:"
							}), /* @__PURE__ */ _jsx("dd", {
								className: "text-leaf",
								children: labels.runtime
							})]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ _jsx("dt", {
								className: "text-muted",
								children: "node:"
							}), /* @__PURE__ */ _jsx("dd", {
								className: "text-ink",
								children: result().node
							})]
						})
					]
				}) : /* @__PURE__ */ _jsx("p", {
					className: "text-xs leading-6 text-muted",
					children: labels.idle
				})
			})]
		})]
	});
}

//# sourceMappingURL=action-demo.__client_ssr.js.map
