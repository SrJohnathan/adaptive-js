import { init, ref, signal, useRouter } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@adaptive-js/web/jsx-runtime";
function normalize(value) {
	return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
export function SearchPalette({ entries, labels }) {
	const [open, setOpen] = signal(false);
	const [query, setQuery] = signal("");
	const input = ref();
	const router = useRouter();
	const results = () => {
		const term = normalize(query().trim());
		if (!term) return entries.slice(0, 7);
		return entries.filter((entry) => normalize(`${entry.title} ${entry.description} ${entry.section}`).includes(term)).slice(0, 8);
	};
	init(() => {
		function onKeyDown(event) {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setOpen(true);
				window.requestAnimationFrame(() => input.current?.focus());
			}
			if (event.key === "Escape") setOpen(false);
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	});
	function showSearch() {
		setOpen(true);
		window.requestAnimationFrame(() => input.current?.focus());
	}
	function go(path, event) {
		event.preventDefault();
		setOpen(false);
		setQuery("");
		router.push(path);
	}
	return /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsxs("button", {
		type: "button",
		onClick: showSearch,
		className: "group flex h-9 w-full items-center gap-2 rounded-xl border border-outline bg-surface px-3 text-left text-xs text-on-surface-variant shadow-elevation-1 transition duration-200 ease-standard hover:border-outline-strong hover:text-on-surface hover:shadow-elevation-2 sm:w-56",
		"aria-label": labels.search,
		children: [
			/* @__PURE__ */ _jsx(Icon, {
				name: "search",
				size: 15,
				className: "shrink-0 text-on-surface-variant group-hover:text-lime"
			}),
			/* @__PURE__ */ _jsx("span", {
				className: "flex-1 truncate",
				children: labels.search
			}),
			/* @__PURE__ */ _jsx("kbd", {
				className: "hidden rounded border border-outline bg-surface-low px-1.5 py-0.5 font-mono text-[0.6rem] text-on-surface-variant sm:block",
				children: "Ctrl K"
			})
		]
	}), () => open() ? /* @__PURE__ */ _jsx("div", {
		className: "fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm",
		onClick: (event) => {
			if (event.target === event.currentTarget) setOpen(false);
		},
		children: /* @__PURE__ */ _jsxs("div", {
			className: "w-full max-w-xl overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-4",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": labels.search,
			children: [
				/* @__PURE__ */ _jsxs("div", {
					className: "flex items-center gap-3 border-b border-outline px-5 py-4",
					children: [
						/* @__PURE__ */ _jsx(Icon, {
							name: "search",
							size: 19,
							className: "text-leaf"
						}),
						/* @__PURE__ */ _jsx("input", {
							ref: input,
							type: "search",
							value: "",
							placeholder: labels.placeholder,
							onInput: (event) => setQuery(event.currentTarget.value),
							className: "min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted",
							"aria-label": labels.term
						}),
						/* @__PURE__ */ _jsx("button", {
							type: "button",
							onClick: () => setOpen(false),
							className: "rounded-md p-1 text-muted hover:bg-mist hover:text-ink",
							"aria-label": labels.close,
							children: /* @__PURE__ */ _jsx(Icon, {
								name: "x",
								size: 17
							})
						})
					]
				}),
				/* @__PURE__ */ _jsx("div", {
					className: "max-h-[55vh] overflow-y-auto p-2",
					children: () => results().length ? results().map((entry) => /* @__PURE__ */ _jsxs("a", {
						href: entry.path,
						onClick: (event) => go(entry.path, event),
						className: "group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 ease-standard hover:bg-surface-container",
						children: [
							/* @__PURE__ */ _jsx("span", {
								className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container text-lime",
								children: /* @__PURE__ */ _jsx(Icon, {
									name: "book",
									size: 15
								})
							}),
							/* @__PURE__ */ _jsxs("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ _jsx("span", {
									className: "block text-sm font-semibold text-ink",
									children: entry.title
								}), /* @__PURE__ */ _jsx("span", {
									className: "block truncate text-xs text-muted",
									children: entry.description
								})]
							}),
							/* @__PURE__ */ _jsx("span", {
								className: "text-[0.62rem] font-semibold uppercase tracking-wider text-muted",
								children: entry.section
							})
						]
					}, entry.path)) : /* @__PURE__ */ _jsxs("div", {
						className: "px-4 py-10 text-center",
						children: [/* @__PURE__ */ _jsx("p", {
							className: "text-sm font-semibold text-ink",
							children: labels.noResults
						}), /* @__PURE__ */ _jsx("p", {
							className: "mt-1 text-xs text-muted",
							children: labels.noResultsHint
						})]
					})
				}),
				/* @__PURE__ */ _jsxs("div", {
					className: "flex items-center justify-between border-t border-outline bg-surface-low px-5 py-2.5 text-[0.65rem] text-on-surface-variant",
					children: [/* @__PURE__ */ _jsx("span", { children: labels.footer }), /* @__PURE__ */ _jsxs("span", { children: [
						/* @__PURE__ */ _jsx("kbd", { children: "Esc" }),
						" ",
						labels.esc
					] })]
				})
			]
		})
	}) : /* @__PURE__ */ _jsx(_Fragment, {})] });
}

//# sourceMappingURL=search-palette.__client_ssr.js.map
