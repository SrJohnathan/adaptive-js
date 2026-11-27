import { useDocsI18n } from "../i18n.js";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@adaptive-js/web/jsx-runtime";
export function PageHeader({ eyebrow, title, description }) {
	return /* @__PURE__ */ _jsxs("header", {
		className: "mb-12 border-b border-outline pb-9",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "mb-4 inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime shadow-elevation-1",
				children: [/* @__PURE__ */ _jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-leaf" }), eyebrow]
			}),
			/* @__PURE__ */ _jsx("h1", {
				className: "max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl",
				children: title
			}),
			/* @__PURE__ */ _jsx("p", {
				className: "mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg",
				children: description
			})
		]
	});
}
export function Section({ id, number, title, description, children }) {
	return /* @__PURE__ */ _jsxs("section", {
		id,
		className: "doc-prose mb-14 scroll-mt-24",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "mb-5 flex items-start gap-3",
			children: [number && /* @__PURE__ */ _jsx("span", {
				className: "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-outline bg-surface font-mono text-[0.68rem] font-bold text-lime shadow-elevation-1",
				children: number
			}), /* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("h2", {
				className: "text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[1.7rem]",
				children: title
			}), description && /* @__PURE__ */ _jsx("p", {
				className: "mt-2 text-sm leading-7 sm:text-[0.95rem]",
				children: description
			})] })]
		}), children]
	});
}
export function Callout({ tone = "info", title, children }) {
	const styles = {
		info: "border-l-leaf bg-surface-container text-leaf",
		warning: "border-l-amber-400 bg-[#2a2113] text-amber-300",
		success: "border-l-lime bg-[#1d2a16] text-lime"
	};
	const icons = {
		info: "sparkles",
		warning: "zap",
		success: "check"
	};
	return /* @__PURE__ */ _jsxs("div", {
		className: `my-6 flex gap-3 rounded-2xl border border-outline border-l-4 p-4 shadow-elevation-1 sm:p-5 ${styles[tone]}`,
		children: [/* @__PURE__ */ _jsx(Icon, {
			name: icons[tone],
			size: 18,
			className: "mt-0.5 shrink-0"
		}), /* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("p", {
			className: "text-sm font-bold text-current",
			children: title
		}), /* @__PURE__ */ _jsx("div", {
			className: "mt-1 text-[0.82rem] leading-6 text-current/80",
			children
		})] })]
	});
}
export function FeatureCard({ icon, title, children, href }) {
	const { t } = useDocsI18n();
	const content = /* @__PURE__ */ _jsxs(_Fragment, { children: [
		/* @__PURE__ */ _jsx("span", {
			className: "mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container text-lime shadow-elevation-1",
			children: /* @__PURE__ */ _jsx(Icon, {
				name: icon,
				size: 19
			})
		}),
		/* @__PURE__ */ _jsx("h3", {
			className: "text-base font-bold tracking-[-0.02em] text-ink",
			children: title
		}),
		/* @__PURE__ */ _jsx("p", {
			className: "mt-2 text-sm leading-6 text-muted",
			children
		}),
		href && /* @__PURE__ */ _jsxs("span", {
			className: "mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-lime",
			children: [
				t("learnMore"),
				" ",
				/* @__PURE__ */ _jsx(Icon, {
					name: "arrow-right",
					size: 13
				})
			]
		})
	] });
	return href ? /* @__PURE__ */ _jsx("a", {
		href,
		className: "group rounded-2xl p-6 transition-colors duration-200 ease-standard hover:bg-surface-container/60",
		children: content
	}) : /* @__PURE__ */ _jsx("div", {
		className: "rounded-2xl p-6",
		children: content
	});
}
export function Pill({ children, tone = "green" }) {
	const styles = {
		green: "border-outline bg-surface-container text-leaf",
		gray: "border-outline bg-surface text-on-surface-variant",
		lime: "border-lime/40 bg-primary-container text-primary"
	};
	return /* @__PURE__ */ _jsx("span", {
		className: `inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.65rem] font-semibold ${styles[tone]}`,
		children
	});
}

//# sourceMappingURL=ui.js.map
