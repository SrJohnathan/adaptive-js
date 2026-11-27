import { batch, memo, signal, store } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function ReactivityPlayground({ labels }) {
	const [price, setPrice] = signal(120);
	const [quantity, setQuantity] = signal(2);
	const [coupon, setCoupon] = signal(false);
	const [updates, setUpdates] = signal(0);
	const form = store({
		nome: "Ada",
		email: "ada@example.com"
	});
	const [name, setName] = form.nome;
	const [email, setEmail] = form.email;
	const subtotal = memo(() => price() * quantity());
	const total = memo(() => coupon() ? subtotal() * .9 : subtotal());
	function changeQuantity(next) {
		batch(() => {
			setQuantity(Math.max(1, Math.min(9, next)));
			setUpdates((value) => value + 1);
		});
	}
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose overflow-hidden rounded-2xl border border-outline bg-surface",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3",
			children: [/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center gap-2 text-xs font-bold text-ink",
				children: [
					/* @__PURE__ */ _jsx(Icon, {
						name: "sparkles",
						size: 15,
						className: "text-leaf"
					}),
					" ",
					labels.title
				]
			}), /* @__PURE__ */ _jsxs("span", {
				className: "font-mono text-[0.62rem] text-muted",
				children: [
					() => updates(),
					" ",
					labels.updates
				]
			})]
		}), /* @__PURE__ */ _jsxs("div", {
			className: "grid lg:grid-cols-2",
			children: [/* @__PURE__ */ _jsxs("div", {
				className: "border-b border-outline p-6 lg:border-b-0 lg:border-r",
				children: [
					/* @__PURE__ */ _jsx("p", {
						className: "text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted",
						children: "signal + memo + batch"
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "mt-5 flex items-center gap-3",
						children: [
							/* @__PURE__ */ _jsx("button", {
								type: "button",
								onClick: () => changeQuantity(quantity() - 1),
								className: "h-9 w-9 rounded-lg border border-outline text-lg text-ink hover:bg-paper",
								"aria-label": labels.decrement,
								children: "−"
							}),
							/* @__PURE__ */ _jsx("span", {
								className: "w-8 text-center font-mono text-lg font-bold text-on-surface",
								children: () => quantity()
							}),
							/* @__PURE__ */ _jsx("button", {
								type: "button",
								onClick: () => changeQuantity(quantity() + 1),
								className: "h-9 w-9 rounded-lg border border-outline text-lg text-ink hover:bg-paper",
								"aria-label": labels.increment,
								children: "+"
							}),
							/* @__PURE__ */ _jsxs("span", {
								className: "ml-2 text-xs text-muted",
								children: ["× R$ ", () => price()]
							})
						]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "mt-6 space-y-2 rounded-xl bg-paper p-4 font-mono text-xs",
						children: [
							/* @__PURE__ */ _jsxs("div", {
								className: "flex justify-between text-muted",
								children: [/* @__PURE__ */ _jsx("span", { children: labels.subtotal }), /* @__PURE__ */ _jsx("span", { children: () => subtotal().toFixed(2) })]
							}),
							/* @__PURE__ */ _jsxs("div", {
								className: "flex justify-between text-muted",
								children: [/* @__PURE__ */ _jsx("span", { children: labels.discount }), /* @__PURE__ */ _jsx("span", { children: () => coupon() ? "10%" : "—" })]
							}),
							/* @__PURE__ */ _jsxs("div", {
								className: "flex justify-between border-t border-outline pt-2 text-sm font-bold text-on-surface",
								children: [/* @__PURE__ */ _jsx("span", { children: labels.total }), /* @__PURE__ */ _jsxs("span", { children: ["R$ ", () => total().toFixed(2)] })]
							})
						]
					}),
					/* @__PURE__ */ _jsx("button", {
						type: "button",
						onClick: () => setCoupon(!coupon()),
						className: () => `mt-4 rounded-lg border px-3 py-2 text-xs font-bold transition ${coupon() ? "border-leaf bg-leaf text-on-leaf" : "border-outline bg-surface text-muted hover:text-ink"}`,
						children: () => coupon() ? labels.remove : labels.apply
					})
				]
			}), /* @__PURE__ */ _jsxs("div", {
				className: "p-6",
				children: [
					/* @__PURE__ */ _jsx("p", {
						className: "text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted",
						children: "store"
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "mt-5 space-y-4",
						children: [/* @__PURE__ */ _jsxs("label", {
							className: "block text-xs font-semibold text-ink",
							children: [labels.name, /* @__PURE__ */ _jsx("input", {
								value: name(),
								onInput: (event) => setName(event.currentTarget.value),
								className: "mt-1.5 w-full rounded-xl border border-outline bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
							})]
						}), /* @__PURE__ */ _jsxs("label", {
							className: "block text-xs font-semibold text-ink",
							children: [labels.email, /* @__PURE__ */ _jsx("input", {
								type: "email",
								value: email(),
								onInput: (event) => setEmail(event.currentTarget.value),
								className: "mt-1.5 w-full rounded-xl border border-outline bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-leaf"
							})]
						})]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "mt-5 rounded-xl border border-leaf/15 bg-surface-container p-4 text-xs leading-6 text-on-surface",
						children: [
							labels.preview,
							" ",
							/* @__PURE__ */ _jsx("strong", { children: () => name() || labels.guest }),
							/* @__PURE__ */ _jsx("br", {}),
							/* @__PURE__ */ _jsx("span", {
								className: "break-all text-leaf",
								children: () => email() || labels.enterEmail
							})
						]
					})
				]
			})]
		})]
	});
}

//# sourceMappingURL=reactivity-playground.__client_ssr.js.map
