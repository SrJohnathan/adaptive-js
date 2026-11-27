import { CodeBlock } from "../components/code-block.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, PageHeader, Pill, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const projectTree = `examples/meu-app/
├── .env
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── public/
│   └── styles.css
└── src/
    ├── components/
    │   └── counter.tsx
    └── pages/
        └── index.tsx`;
function InstallationPage() {
	const snippets = useDocsSnippets();
	const { t } = useDocsI18n();
	const c = useDocsContent().installation;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/instalacao",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsx(Callout, {
				title: c.scaffoldTitle,
				tone: "success",
				children: c.scaffoldText
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "monorepo",
				number: "01",
				title: c.monorepo.title,
				description: c.monorepo.description,
				children: [/* @__PURE__ */ _jsx(CodeBlock, {
					language: "bash",
					title: "terminal",
					code: c.monorepo.commands
				}), /* @__PURE__ */ _jsx("p", { children: c.monorepo.text })]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "projeto",
				number: "02",
				title: c.project.title,
				description: c.project.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "bash",
						title: t("monorepoRoot"),
						code: `node create-adaptive-app/index.mjs examples/meu-app --local`
					}),
					/* @__PURE__ */ _jsx("p", { children: c.project.text }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "json",
						title: "examples/meu-app/package.json",
						code: snippets.localPackage
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.project.calloutTitle,
						tone: "info",
						children: c.project.calloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "arquivos",
				number: "03",
				title: c.files.title,
				description: c.files.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "bash",
						title: "examples/meu-app/",
						code: projectTree
					}),
					/* @__PURE__ */ _jsx("p", { children: c.files.envText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "html",
						title: "examples/meu-app/index.html",
						code: snippets.indexHtml
					}),
					/* @__PURE__ */ _jsx("p", { children: c.files.counterText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "examples/meu-app/src/components/counter.tsx",
						code: snippets.counter
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "tailwind",
				number: "04",
				title: c.tailwind.title,
				description: c.tailwind.description,
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "mb-5 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ _jsx(Pill, { children: "Tailwind 4" }),
							/* @__PURE__ */ _jsx(Pill, {
								tone: "gray",
								children: "@tailwindcss/postcss"
							}),
							/* @__PURE__ */ _jsx(Pill, {
								tone: "gray",
								children: c.tailwind.automatic
							})
						]
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "css",
						title: "examples/meu-app/public/styles.css",
						code: snippets.tailwindCss
					}),
					/* @__PURE__ */ _jsx("p", { children: c.tailwind.text })
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "executar",
				number: "05",
				title: c.run.title,
				description: c.run.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "bash",
						title: t("monorepoRoot"),
						code: c.run.commands
					}),
					/* @__PURE__ */ _jsx("p", { children: c.run.text }),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.run.commandsTitle,
						tone: "info",
						children: c.run.commandsText
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.run.docsTitle,
						tone: "success",
						children: c.run.docsText
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/fundamentos",
					className: "inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime",
					children: [
						c.run.next,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14
						})
					]
				}), /* @__PURE__ */ _jsxs("a", {
					href: "/server-actions",
					className: "inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink",
					children: [
						c.run.action,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "server",
							size: 14,
							className: "text-leaf"
						})
					]
				})]
			})
		]
	});
}
export default withDocsI18n(InstallationPage, {
	page: "installation",
	examples: { filesTree: projectTree }
});

//# sourceMappingURL=instalacao.js.map
