import { init, signal, useRouter } from "@adaptive-js/web";
import { Icon, Logo } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "@adaptive-js/web/jsx-runtime";
function isNavigationItemActive(currentPath, path, hash, ready) {
	const [destination, section] = path.split("#");
	return currentPath === destination && (!section || ready && hash === `#${section}`);
}
export function MobileNav({ currentPath, navigation, labels }) {
	const [open, setOpen] = signal(false);
	const [ready, setReady] = signal(false);
	const router = useRouter();
	init(() => setReady(true));
	function go(path, event) {
		event.preventDefault();
		setOpen(false);
		const destination = path.split("#")[0];
		if (destination === currentPath) {
			if (path.includes("#")) {
				router.push(path, { scroll: false });
				document.querySelector(path.slice(path.indexOf("#")))?.scrollIntoView();
			} else {
				window.scrollTo({
					top: 0,
					behavior: "smooth"
				});
			}
			return;
		}
		router.push(path);
	}
	return /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx("button", {
		type: "button",
		onClick: () => setOpen(!open()),
		className: "flex h-9 w-9 items-center justify-center rounded-xl border border-outline bg-surface text-on-surface shadow-elevation-1 lg:hidden",
		"aria-label": () => open() ? labels.close : labels.open,
		"aria-expanded": () => open(),
		children: () => open() ? /* @__PURE__ */ _jsx(Icon, {
			name: "x",
			size: 18
		}) : /* @__PURE__ */ _jsx(Icon, {
			name: "menu",
			size: 18
		})
	}), () => open() ? /* @__PURE__ */ _jsx("div", {
		className: "fixed inset-x-0 top-[65px] z-50 max-h-[calc(100vh-65px)] overflow-y-auto border-b border-outline bg-surface p-5 shadow-elevation-3 lg:hidden",
		children: /* @__PURE__ */ _jsxs("nav", {
			"aria-label": labels.navigation,
			className: "mx-auto max-w-6xl",
			children: [navigation.map((group) => /* @__PURE__ */ _jsxs("div", {
				className: "mb-6",
				children: [/* @__PURE__ */ _jsx("p", {
					className: "mb-2 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted",
					children: group.label
				}), group.items.map((item) => {
					const active = () => isNavigationItemActive(currentPath, item.path, router.hash(), ready());
					return /* @__PURE__ */ _jsxs("a", {
						href: item.path,
						onClick: (event) => go(item.path, event),
						"aria-current": () => active() ? "page" : undefined,
						className: () => `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ease-standard ${active() ? "bg-primary text-on-primary shadow-elevation-1" : "text-on-surface hover:bg-surface-container"}`,
						children: [item.title, /* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 15
						})]
					}, item.path);
				})]
			}, group.label)), /* @__PURE__ */ _jsxs("div", {
				className: "flex items-center justify-between border-t border-outline pt-5",
				children: [/* @__PURE__ */ _jsx(Logo, {}), /* @__PURE__ */ _jsx("span", {
					className: "text-[0.65rem] text-muted",
					children: labels.footer
				})]
			})]
		})
	}) : null] });
}
export function Sidebar({ currentPath, navigation, labels }) {
	const [ready, setReady] = signal(false);
	const router = useRouter();
	init(() => setReady(true));
	function go(path, event) {
		event.preventDefault();
		const destination = path.split("#")[0];
		if (destination === currentPath) {
			if (path.includes("#")) {
				router.push(path, { scroll: false });
				document.querySelector(path.slice(path.indexOf("#")))?.scrollIntoView();
			} else {
				window.scrollTo({
					top: 0,
					behavior: "smooth"
				});
			}
			return;
		}
		router.push(path);
	}
	return /* @__PURE__ */ _jsxs("nav", {
		"aria-label": labels.navigation,
		children: [navigation.map((group) => /* @__PURE__ */ _jsxs("div", {
			className: "mb-8",
			children: [/* @__PURE__ */ _jsx("p", {
				className: "mb-2.5 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted",
				children: group.label
			}), /* @__PURE__ */ _jsx("div", {
				className: "space-y-1",
				children: group.items.map((item) => {
					const active = () => isNavigationItemActive(currentPath, item.path, router.hash(), ready());
					return /* @__PURE__ */ _jsxs("a", {
						href: item.path,
						onClick: (event) => go(item.path, event),
						"aria-current": () => active() ? "page" : undefined,
						className: () => `group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[0.82rem] font-medium transition-colors duration-200 ease-standard ${active() ? "bg-primary text-on-primary shadow-elevation-1" : "text-on-surface-variant hover:bg-surface hover:text-on-surface"}`,
						children: [/* @__PURE__ */ _jsx("span", {
							className: () => active() ? "text-on-primary" : "text-on-surface-variant group-hover:text-lime",
							children: /* @__PURE__ */ _jsx(Icon, {
								name: item.path === "/api" ? "code" : item.path === "/instalacao" ? "terminal" : item.path === "/" ? "book" : "layers",
								size: 15
							})
						}), item.title]
					}, item.path);
				})
			})]
		}, group.label)), /* @__PURE__ */ _jsxs("div", {
			className: "rounded-2xl border border-outline bg-surface p-4 shadow-elevation-1",
			children: [
				/* @__PURE__ */ _jsxs("div", {
					className: "mb-2 flex items-center gap-2 text-xs font-bold text-ink",
					children: [
						/* @__PURE__ */ _jsx(Icon, {
							name: "package",
							size: 15,
							className: "text-leaf"
						}),
						" ",
						labels.localPackages
					]
				}),
				/* @__PURE__ */ _jsx("p", {
					className: "text-[0.7rem] leading-5 text-muted",
					children: labels.localPackagesDescription
				}),
				/* @__PURE__ */ _jsxs("a", {
					href: "/instalacao",
					className: "mt-3 inline-flex items-center gap-1 text-[0.7rem] font-bold text-leaf hover:underline",
					children: [
						labels.viewInstallation,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 12
						})
					]
				})
			]
		})]
	});
}

//# sourceMappingURL=mobile-nav.__client_ssr.js.map
