import { batch, memo, signal } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function CounterDemo({ labels }) {
	const [count, setCount] = signal(0);
	const [step, setStep] = signal(1);
	const [clicks, setClicks] = signal(0);
	const double = memo(() => count() * 2);
	function increment() {
		batch(() => {
			setCount((value) => value + step());
			setClicks((value) => value + 1);
		});
	}
	return /* @__PURE__ */ _jsxs("div", {
		className: "material-card not-prose overflow-hidden rounded-2xl shadow-elevation-2",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center justify-between border-b border-outline bg-surface-low px-5 py-3",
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
				}), /* @__PURE__ */ _jsx("span", {
					className: "rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime",
					children: "\"hydrate\""
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center",
				children: [/* @__PURE__ */ _jsxs("div", { children: [
					/* @__PURE__ */ _jsx("p", {
						className: "text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted",
						children: labels.current
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "mt-2 flex items-baseline gap-3",
						children: [/* @__PURE__ */ _jsx("strong", {
							className: "font-mono text-5xl font-semibold tracking-[-0.06em] text-lime",
							children: () => count()
						}), /* @__PURE__ */ _jsxs("span", {
							className: "text-sm text-muted",
							children: [
								labels.double,
								" ",
								/* @__PURE__ */ _jsx("span", {
									className: "font-mono font-bold text-leaf",
									children: () => double()
								})
							]
						})]
					}),
					/* @__PURE__ */ _jsxs("p", {
						className: "mt-3 text-xs text-muted",
						children: [
							labels.clicks,
							" ",
							() => clicks(),
							" · ",
							labels.batch
						]
					})
				] }), /* @__PURE__ */ _jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ _jsx("button", {
							type: "button",
							onClick: () => setCount((value) => value - step()),
							className: "flex h-11 w-11 items-center justify-center rounded-xl border border-outline bg-surface text-xl text-on-surface shadow-elevation-1 transition duration-200 ease-standard hover:bg-surface-container",
							"aria-label": labels.decrement,
							children: "−"
						}),
						/* @__PURE__ */ _jsxs("button", {
							type: "button",
							onClick: increment,
							className: "material-button material-button-primary h-11 px-5",
							children: [
								/* @__PURE__ */ _jsx(Icon, {
									name: "zap",
									size: 15
								}),
								" ",
								labels.increment
							]
						}),
						/* @__PURE__ */ _jsx("button", {
							type: "button",
							onClick: () => {
								setCount(0);
								setClicks(0);
							},
							className: "material-button material-button-secondary h-11 px-4 text-xs",
							children: labels.reset
						})
					]
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "flex flex-wrap items-center gap-2 border-t border-outline bg-surface-low px-6 py-3",
				children: [/* @__PURE__ */ _jsx("span", {
					className: "mr-1 text-[0.65rem] font-semibold text-muted",
					children: labels.step
				}), [
					1,
					5,
					10
				].map((value) => /* @__PURE__ */ _jsx("button", {
					type: "button",
					onClick: () => setStep(value),
					className: () => `rounded-lg border px-2.5 py-1 font-mono text-[0.65rem] font-bold transition duration-200 ease-standard ${step() === value ? "border-primary bg-primary text-on-primary shadow-elevation-1" : "border-outline bg-surface text-on-surface-variant hover:text-on-surface"}`,
					children: value
				}, value))]
			})
		]
	});
}

//# sourceMappingURL=counter-demo.__client_ssr.js.map
