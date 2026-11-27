import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { useDocsContent, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
function NotFoundPage() {
	const c = useDocsContent().notFound;
	return /* @__PURE__ */ _jsx(SiteShell, {
		currentPath: "",
		children: /* @__PURE__ */ _jsx("section", {
			className: "doc-grid flex min-h-[65vh] items-center justify-center rounded-[2rem] border border-outline bg-surface-container px-6 py-16 text-center",
			children: /* @__PURE__ */ _jsxs("div", { children: [
				/* @__PURE__ */ _jsx("p", {
					className: "font-mono text-sm font-bold uppercase tracking-[0.18em] text-leaf",
					children: "HTTP 404"
				}),
				/* @__PURE__ */ _jsx("h1", {
					className: "mt-4 text-4xl font-bold tracking-[-0.045em] text-ink sm:text-5xl",
					children: c.title
				}),
				/* @__PURE__ */ _jsx("p", {
					className: "mx-auto mt-4 max-w-md text-sm leading-7 text-muted",
					children: c.description
				}),
				/* @__PURE__ */ _jsxs("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ _jsxs("a", {
						href: "/",
						className: "inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-lime",
						children: [
							c.home,
							" ",
							/* @__PURE__ */ _jsx(Icon, {
								name: "arrow-right",
								size: 15
							})
						]
					}), /* @__PURE__ */ _jsx("a", {
						href: "/api",
						className: "inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-5 py-3 text-sm font-bold text-ink",
						children: c.api
					})]
				})
			] })
		})
	});
}
export default withDocsI18n(NotFoundPage, {
	page: "notFound",
	status: 404
});

//# sourceMappingURL=404.js.map
