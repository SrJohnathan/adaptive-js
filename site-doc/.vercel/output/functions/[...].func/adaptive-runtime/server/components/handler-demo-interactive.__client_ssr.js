import { createHandler, signal, useHandler } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const handlerName = "docs-callback-demo";
export function HandlerDemoSender({ labels }) {
	const notify = useHandler(handlerName);
	const [message, setMessage] = signal(labels.defaultMessage);
	function send() {
		notify(message().trim() || labels.defaultMessage);
	}
	return /* @__PURE__ */ _jsxs("div", {
		className: "border-t border-outline pt-5",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ _jsx("p", {
					className: "text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted",
					children: labels.sender
				}), /* @__PURE__ */ _jsx(Icon, {
					name: "zap",
					size: 16,
					className: "text-leaf"
				})]
			}),
			/* @__PURE__ */ _jsxs("label", {
				className: "mt-5 block text-xs font-semibold text-ink",
				htmlFor: "callback-message",
				children: [labels.payload, /* @__PURE__ */ _jsx("input", {
					id: "callback-message",
					type: "text",
					value: message(),
					onInput: (event) => setMessage(event.currentTarget.value),
					placeholder: labels.messagePlaceholder,
					className: "mt-2 w-full rounded-xl border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/30"
				})]
			}),
			/* @__PURE__ */ _jsxs("button", {
				type: "button",
				onClick: send,
				className: "material-button material-button-primary mt-4 h-11 w-full",
				children: [
					/* @__PURE__ */ _jsx(Icon, {
						name: "arrow-right",
						size: 16
					}),
					" ",
					labels.emit
				]
			}),
			/* @__PURE__ */ _jsx("button", {
				type: "button",
				onClick: () => notify(),
				className: "material-button material-button-secondary mt-2 h-9 w-full text-xs",
				children: labels.noPayload
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "mt-5 rounded-xl bg-[#122d26] px-3.5 py-3 font-mono text-[0.66rem] leading-6 text-[#d8e8dd]",
				children: [
					/* @__PURE__ */ _jsx("span", {
						className: "text-fuchsia-300",
						children: "const"
					}),
					" notify = ",
					/* @__PURE__ */ _jsx("span", {
						className: "text-sky-300",
						children: "useHandler"
					}),
					"(",
					/* @__PURE__ */ _jsxs("span", {
						className: "text-emerald-300",
						children: [
							"\"",
							handlerName,
							"\""
						]
					}),
					");"
				]
			})
		]
	});
}
export function HandlerDemoPanel({ label, accent, labels }) {
	const [message, setMessage] = signal(labels.waiting);
	const [received, setReceived] = signal(false);
	const [count, setCount] = signal(0);
	createHandler(handlerName, (nextMessage) => {
		setMessage(nextMessage ?? labels.notification);
		setReceived(true);
		setCount((value) => value + 1);
	});
	return /* @__PURE__ */ _jsxs("div", {
		className: `border-t p-4 transition-colors ${accent ? "border-primary bg-surface-container" : "border-outline bg-surface-low"}`,
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ _jsx("span", {
					className: "text-xs font-bold text-ink",
					children: label
				}), /* @__PURE__ */ _jsxs("span", {
					className: `inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.58rem] font-bold ${received() ? "bg-leaf text-on-leaf" : "bg-paper text-muted"}`,
					children: [() => received() ? /* @__PURE__ */ _jsx(Icon, {
						name: "check",
						size: 11
					}) : /* @__PURE__ */ _jsx(Icon, {
						name: "signal",
						size: 11
					}), () => received() ? labels.received : labels.registered]
				})]
			}),
			/* @__PURE__ */ _jsx("p", {
				"aria-live": "polite",
				className: "mt-4 min-h-12 text-sm font-semibold leading-6 text-on-surface",
				children: () => message()
			}),
			/* @__PURE__ */ _jsxs("p", {
				className: "mt-2 text-[0.65rem] text-muted",
				children: [
					labels.events,
					" ",
					/* @__PURE__ */ _jsx("span", {
						className: "font-mono font-bold text-leaf",
						children: () => count()
					})
				]
			})
		]
	});
}

//# sourceMappingURL=handler-demo-interactive.__client_ssr.js.map
