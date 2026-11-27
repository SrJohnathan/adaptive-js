import { CounterDemo } from "../components/counter-demo.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, FeatureCard, Pill, Section } from "../components/ui.js";
import { useDocsContent, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const architectureMeta = [
	{
		icon: "server",
		tone: "bg-primary text-on-primary"
	},
	{
		icon: "code",
		tone: "text-on-surface"
	},
	{
		icon: "layers",
		tone: "text-on-surface"
	}
];
const featureMeta = [
	{
		icon: "layers",
		href: "/fundamentos#hidratacao"
	},
	{
		icon: "signal",
		href: "/reatividade"
	},
	{
		icon: "route",
		href: "/roteamento"
	},
	{
		icon: "server",
		href: "/server-actions"
	}
];
const stepMeta = [
	{
		href: "/instalacao#monorepo",
		icon: "terminal"
	},
	{
		href: "/instalacao#projeto",
		icon: "package"
	},
	{
		href: "/instalacao#tailwind",
		icon: "sparkles"
	}
];
function DocsPage() {
	const content = useDocsContent();
	const c = content.home;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/docs",
		children: [
			/* @__PURE__ */ _jsx(Section, {
				id: "arquitetura",
				title: c.architecture.title,
				description: c.architecture.description,
				children: /* @__PURE__ */ _jsx("div", {
					className: "not-prose grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center",
					children: c.architecture.items.map((item, index) => /* @__PURE__ */ _jsxs("div", {
						className: "contents",
						children: [/* @__PURE__ */ _jsxs("div", {
							className: `rounded-2xl p-5 ${architectureMeta[index].tone}`,
							children: [
								/* @__PURE__ */ _jsx(Icon, {
									name: architectureMeta[index].icon,
									size: 21
								}),
								/* @__PURE__ */ _jsx("h3", {
									className: "mt-4 text-sm font-bold",
									children: item.title
								}),
								/* @__PURE__ */ _jsx("p", {
									className: `mt-1 text-xs leading-5 ${index === 0 ? "text-lime/70" : "text-muted"}`,
									children: item.text
								})
							]
						}), index < 2 && /* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 18,
							className: "mx-auto hidden text-leaf md:block"
						})]
					}, item.title))
				})
			}),
			/* @__PURE__ */ _jsx(Section, {
				title: c.included.title,
				description: c.included.description,
				children: /* @__PURE__ */ _jsx("div", {
					className: "not-prose grid gap-4 sm:grid-cols-2",
					children: c.included.items.map((item, index) => /* @__PURE__ */ _jsx(FeatureCard, {
						icon: featureMeta[index].icon,
						title: item.title,
						href: featureMeta[index].href,
						children: item.text
					}, item.title))
				})
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "demonstracao",
				title: c.demo.title,
				description: c.demo.description,
				children: /* @__PURE__ */ _jsx(CounterDemo, { labels: content.demos.counter })
			}),
			/* @__PURE__ */ _jsxs(Section, {
				title: c.local.title,
				description: c.local.description,
				children: [/* @__PURE__ */ _jsx("div", {
					className: "not-prose grid gap-4 md:grid-cols-3",
					children: c.local.steps.map((item, index) => /* @__PURE__ */ _jsxs("a", {
						href: stepMeta[index].href,
						className: "group rounded-2xl p-5 transition-colors duration-200 ease-standard hover:bg-surface-container/60",
						children: [
							/* @__PURE__ */ _jsxs("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ _jsxs("span", {
									className: "font-mono text-xs font-bold text-leaf",
									children: ["0", index + 1]
								}), /* @__PURE__ */ _jsx(Icon, {
									name: stepMeta[index].icon,
									size: 18,
									className: "text-muted group-hover:text-leaf"
								})]
							}),
							/* @__PURE__ */ _jsx("h3", {
								className: "mt-5 text-sm font-bold text-ink",
								children: item.title
							}),
							/* @__PURE__ */ _jsx("p", {
								className: "mt-2 text-xs leading-6 text-muted",
								children: item.text
							})
						]
					}, item.title))
				}), /* @__PURE__ */ _jsx(Callout, {
					title: c.local.calloutTitle,
					tone: "success",
					children: c.local.calloutText
				})]
			}),
			/* @__PURE__ */ _jsx("section", {
				className: "not-prose overflow-hidden rounded-[2rem] border border-leaf/30 bg-primary px-6 py-10 text-white shadow-elevation-3 sm:px-10",
				children: /* @__PURE__ */ _jsxs("div", {
					className: "flex flex-col gap-7 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ _jsxs("div", { children: [
						/* @__PURE__ */ _jsx(Pill, {
							tone: "lime",
							children: c.cta.pill
						}),
						/* @__PURE__ */ _jsx("h2", {
							className: "mt-4 text-3xl font-bold tracking-[-0.04em]",
							children: c.cta.title
						}),
						/* @__PURE__ */ _jsx("p", {
							className: "mt-3 max-w-xl text-sm leading-7 text-white/70",
							children: c.cta.description
						})
					] }), /* @__PURE__ */ _jsxs("a", {
						href: "/instalacao",
						className: "material-button h-12 shrink-0 bg-primary-container px-5 text-primary shadow-elevation-2 hover:bg-lime",
						children: [
							c.cta.button,
							" ",
							/* @__PURE__ */ _jsx(Icon, {
								name: "arrow-right",
								size: 16
							})
						]
					})]
				})
			})
		]
	});
}
export default withDocsI18n(DocsPage, { page: "home" });

//# sourceMappingURL=docs.js.map
