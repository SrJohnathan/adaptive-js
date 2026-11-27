import * as LucideIcons from "@adaptive-js/extension-lucide-animation-icons";
import { signal } from "@adaptive-js/web";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const iconRegistry = LucideIcons;
const iconNames = Object.keys(iconRegistry).filter((name) => typeof iconRegistry[name] === "function").sort((a, b) => a.localeCompare(b));
const palette = [
	"#7fc89f",
	"#5eead4",
	"#7dd3fc",
	"#c4b5fd",
	"#f9a8d4",
	"#fbbf24",
	"#bef264"
];
function colorFor(name) {
	let hash = 0;
	for (let index = 0; index < name.length; index++) {
		hash = name.charCodeAt(index) + ((hash << 5) - hash);
	}
	return palette[Math.abs(hash) % palette.length];
}
export function LucideIconsShowcase({ labels }) {
	const [searchTerm, setSearchTerm] = signal("");
	const [iconSize, setIconSize] = signal(32);
	const [animDuration, setAnimDuration] = signal(700);
	const [randomColors, setRandomColors] = signal(false);
	const filteredIcons = () => {
		const term = searchTerm().trim().toLowerCase();
		if (!term) return iconNames;
		return iconNames.filter((name) => name.toLowerCase().includes(term));
	};
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "grid gap-4 rounded-2xl border border-outline bg-surface p-4 shadow-elevation-1 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ _jsxs("label", {
						className: "block text-xs font-bold text-ink",
						htmlFor: "icon-search",
						children: [labels.search, /* @__PURE__ */ _jsx("input", {
							id: "icon-search",
							type: "search",
							value: () => searchTerm(),
							onInput: (event) => setSearchTerm(event.currentTarget.value),
							placeholder: labels.searchPlaceholder,
							className: "mt-2 w-full rounded-xl border border-outline bg-surface-low px-3 py-2.5 text-sm text-on-surface outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/30"
						})]
					}),
					/* @__PURE__ */ _jsxs("label", {
						className: "block text-xs font-bold text-ink",
						htmlFor: "icon-size",
						children: [
							labels.size,
							" ",
							() => iconSize(),
							"px",
							/* @__PURE__ */ _jsx("input", {
								id: "icon-size",
								type: "range",
								min: "16",
								max: "64",
								value: () => String(iconSize()),
								onInput: (event) => setIconSize(Number(event.currentTarget.value)),
								className: "mt-4 w-full accent-leaf"
							})
						]
					}),
					/* @__PURE__ */ _jsxs("label", {
						className: "block text-xs font-bold text-ink",
						htmlFor: "icon-duration",
						children: [
							labels.duration,
							" ",
							() => animDuration(),
							"ms",
							/* @__PURE__ */ _jsx("input", {
								id: "icon-duration",
								type: "range",
								min: "100",
								max: "1500",
								step: "50",
								value: () => String(animDuration()),
								onInput: (event) => setAnimDuration(Number(event.currentTarget.value)),
								className: "mt-4 w-full accent-leaf"
							})
						]
					}),
					/* @__PURE__ */ _jsx("div", {
						className: "flex items-end",
						children: /* @__PURE__ */ _jsx("button", {
							type: "button",
							"aria-pressed": () => randomColors(),
							className: () => randomColors() ? "w-full rounded-xl border border-leaf bg-surface-container px-3 py-2.5 text-xs font-bold text-lime transition-colors" : "w-full rounded-xl border border-outline bg-surface-low px-3 py-2.5 text-xs font-bold text-on-surface transition-colors hover:border-outline-strong",
							onClick: () => setRandomColors(!randomColors()),
							children: () => randomColors() ? labels.randomColors : labels.defaultColor
						})
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted",
				children: [/* @__PURE__ */ _jsxs("span", { children: [
					labels.showing,
					" ",
					() => filteredIcons().length,
					" ",
					labels.of,
					" ",
					iconNames.length,
					" ",
					labels.icons
				] }), /* @__PURE__ */ _jsx("span", { children: labels.hover })]
			}),
			/* @__PURE__ */ _jsx("div", {
				className: "mt-5 grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6",
				children: () => filteredIcons().map((iconName) => {
					const IconComponent = iconRegistry[iconName];
					if (!IconComponent) return null;
					const color = randomColors() ? colorFor(iconName) : "currentColor";
					return /* @__PURE__ */ _jsxs("div", {
						className: "group flex min-h-32 flex-col items-center justify-between rounded-xl p-3 transition-colors duration-200 ease-standard hover:bg-surface-container",
						children: [/* @__PURE__ */ _jsx("div", {
							className: "flex min-h-16 flex-1 items-center justify-center text-leaf",
							children: /* @__PURE__ */ _jsx(IconComponent, {
								size: () => iconSize(),
								duration: animDuration(),
								animateOnHover: true,
								color
							})
						}), /* @__PURE__ */ _jsx("span", {
							className: "mt-2 w-full break-all text-center font-mono text-[0.6rem] leading-4 text-on-surface-variant group-hover:text-lime",
							title: iconName,
							children: iconName
						})]
					}, iconName);
				})
			}),
			() => filteredIcons().length === 0 ? /* @__PURE__ */ _jsxs("div", {
				className: "mt-6 border-t border-outline p-10 text-center",
				children: [/* @__PURE__ */ _jsx("p", {
					className: "text-sm font-bold text-ink",
					children: labels.empty
				}), /* @__PURE__ */ _jsxs("p", {
					className: "mt-2 text-xs text-muted",
					children: [
						labels.emptyHint,
						" \"",
						() => searchTerm(),
						"\"."
					]
				})]
			}) : null
		]
	});
}

//# sourceMappingURL=lucide-icons-showcase.__client_ssr.js.map
