import { CodeBlock } from "../components/code-block.js";
import I18nDemo from "../components/i18n-demo.js";
import { Icon } from "../components/icon.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, useDocsSnippets, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const localDependencies = `{
  "dependencies": {
    "@adaptive-js/components": "file:../../extension/components",
    "@adaptive-js/extension-auth": "file:../../extension/auth",
    "@adaptive-js/extension-security": "file:../../extension/security",
    "@adaptive-js/extension-i18n": "file:../../extension/i18n",
    "@adaptive-js/extension-lucide-animation-icons": "file:../../extension/lucide-animation-icons"
  }
}`;
const authExample = `"server";

import { createAuth } from "@adaptive-js/extension-auth/server";
import { createMemoryAuthAdapter } from "@adaptive-js/extension-auth/memory-adapter";

export const auth = createAuth({
  adapter: createMemoryAuthAdapter(),
  csrf: { allowedOrigins: ["https://app.example.com"] }
});

export const updateProfile = auth.action(
  async ({ session }) => ({ userId: session.userId })
);`;
const authClientExample = `"hydrate";

import { createAuthClient } from "@adaptive-js/extension-auth/client";

export const { AuthProvider, useAuth } = createAuthClient({
  autoClearOnExpired: true
});

export function UserGreeting() {
  const auth = useAuth();
  return <p>{() => auth.user()?.name ?? "Guest"}</p>;
}`;
const securityExample = `import { createSecurity } from "@adaptive-js/extension-security";

export const security = createSecurity({
  allowedOrigins: ["https://app.example.com"]
});

const nonce = security.generateNonce();
security.applyHeaders(response, { nonce });
await security.protectAction(request, { actionName: "updateProfile" });`;
const i18nConfigExample = `import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";

type Locale = "pt-br" | "en";

export const messages = defineMessages<Locale>({
  "pt-br": {
    greeting: "Olá, {name}!",
    items: "Você tem {count} itens.",
    changeLanguage: "Mudar para inglês"
  },
  en: {
    greeting: "Hello, {name}!",
    items: "You have {count} items.",
    changeLanguage: "Switch to Portuguese"
  }
});

export const { I18nProvider, useI18n } = createI18n<Locale>({
  locale: "pt-br",
  fallbackLocale: "en",
  messages
});`;
const i18nPageExample = `"hydrate";

import { I18nProvider, useI18n } from "../i18n.js";

function LanguageSwitcher() {
  const i18n = useI18n();

  return (
    <button onClick={() => i18n.setLocale("en")}>
      {() => i18n.t("changeLanguage")}
    </button>
  );
}

function Greeting() {
  const i18n = useI18n();
  return <h1>{() => i18n.t("greeting", { name: "Ada" })}</h1>;
}

export default function Page() {
  return (
    <I18nProvider>
      <LanguageSwitcher />
      <Greeting />
    </I18nProvider>
  );
}`;
const i18nLoaderExample = `"server";

import { loadProjectLanguages } from "@adaptive-js/extension-i18n/loader";

export const messages = loadProjectLanguages<"pt-br" | "en">();`;
const lucideExample = `"hydrate";

import { BellIcon } from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  return (
    <button type="button" aria-label="Notifications">
      <BellIcon size={24} animateOnHover duration={900} />
    </button>
  );
}`;
function ExtensionsPage() {
	const snippets = useDocsSnippets();
	const { t } = useDocsI18n();
	const content = useDocsContent();
	const c = content.extensions;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/extensoes",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "pacotes",
				number: "01",
				title: c.packageSection.title,
				description: c.packageSection.description,
				children: [
					/* @__PURE__ */ _jsx(ApiTable, {
						rows: c.packages,
						firstLabel: c.packageSection.package,
						secondLabel: c.packageSection.responsibility
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "json",
						title: t("localDependencies"),
						code: localDependencies
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.packageSection.calloutTitle,
						tone: "info",
						children: c.packageSection.calloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "components",
				number: "02",
				title: "@adaptive-js/components",
				description: c.components.description,
				children: [
					/* @__PURE__ */ _jsx(ApiTable, {
						rows: c.componentsApi,
						firstLabel: c.api,
						secondLabel: c.descriptionLabel
					}),
					/* @__PURE__ */ _jsx("p", { children: c.components.text }),
					/* @__PURE__ */ _jsx("h3", {
						id: "reveal",
						className: "mt-9 scroll-mt-24 text-xl font-bold text-ink",
						children: "Conditional UI: Reveal"
					}),
					/* @__PURE__ */ _jsx("p", { children: c.components.revealText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "reveal.tsx",
						code: snippets.revealSnippet
					}),
					/* @__PURE__ */ _jsx("ul", {
						className: "space-y-2 text-sm leading-7",
						children: c.components.revealItems.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "auth",
				number: "03",
				title: "@adaptive-js/extension-auth",
				description: c.auth.description,
				children: [
					/* @__PURE__ */ _jsx(ApiTable, {
						rows: c.authApi,
						firstLabel: c.api,
						secondLabel: c.descriptionLabel
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "src/auth.tsx",
						code: authExample
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.auth.calloutTitle,
						tone: "warning",
						children: c.auth.calloutText
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "auth-client.tsx",
						code: authClientExample
					}),
					/* @__PURE__ */ _jsx("p", { children: c.auth.memoryText })
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "security",
				number: "04",
				title: "@adaptive-js/extension-security",
				description: c.security.description,
				children: [
					/* @__PURE__ */ _jsx(ApiTable, {
						rows: c.securityApi,
						firstLabel: c.api,
						secondLabel: c.descriptionLabel
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "src/security.ts",
						code: securityExample
					}),
					/* @__PURE__ */ _jsx("p", { children: c.security.exports }),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.security.calloutTitle,
						tone: "warning",
						children: c.security.calloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "i18n",
				number: "05",
				title: "@adaptive-js/extension-i18n",
				description: c.i18n.description,
				children: [
					/* @__PURE__ */ _jsx(I18nDemo, { labels: content.demos.i18nDemo }),
					/* @__PURE__ */ _jsx(ApiTable, {
						rows: c.i18nApi,
						firstLabel: c.api,
						secondLabel: c.descriptionLabel
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "src/i18n.ts",
						code: i18nConfigExample
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "src/pages/index.tsx",
						code: i18nPageExample
					}),
					/* @__PURE__ */ _jsx("ul", {
						className: "space-y-2 text-sm leading-7",
						children: c.i18n.items.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
					}),
					/* @__PURE__ */ _jsx("h3", {
						className: "mt-9 text-xl font-bold text-ink",
						children: c.i18n.loaderTitle
					}),
					/* @__PURE__ */ _jsx("p", { children: c.i18n.loaderText }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "src/translations.ts",
						code: i18nLoaderExample
					}),
					/* @__PURE__ */ _jsx(Callout, {
						title: c.i18n.loaderCalloutTitle,
						tone: "warning",
						children: c.i18n.loaderCalloutText
					})
				]
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "lucide",
				number: "06",
				title: "@adaptive-js/extension-lucide-animation-icons",
				description: c.lucide.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "notifications.tsx",
						code: lucideExample
					}),
					/* @__PURE__ */ _jsx("ul", {
						className: "space-y-2 text-sm leading-7",
						children: c.lucide.items.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
					}),
					/* @__PURE__ */ _jsxs("a", {
						href: "/icones",
						className: "inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime",
						children: [
							c.lucide.gallery,
							" ",
							/* @__PURE__ */ _jsx(Icon, {
								name: "arrow-right",
								size: 14
							})
						]
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/reatividade",
					className: "inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime",
					children: [
						c.lucide.back,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14
						})
					]
				}), /* @__PURE__ */ _jsxs("a", {
					href: "/api",
					className: "inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink",
					children: [
						c.lucide.api,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "code",
							size: 14,
							className: "text-leaf"
						})
					]
				})]
			})
		]
	});
}
function ApiTable({ rows, firstLabel, secondLabel }) {
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose my-6 overflow-hidden rounded-2xl border border-outline bg-surface",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "hidden grid-cols-[minmax(190px,0.8fr)_1.2fr] gap-5 border-b border-outline bg-surface-low px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted sm:grid",
			children: [/* @__PURE__ */ _jsx("span", { children: firstLabel }), /* @__PURE__ */ _jsx("span", { children: secondLabel })]
		}), rows.map(([name, description]) => /* @__PURE__ */ _jsxs("div", {
			className: "grid gap-1 border-b border-outline px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:gap-5 sm:items-baseline",
			children: [/* @__PURE__ */ _jsx("code", {
				className: "font-mono text-[0.72rem] font-semibold text-leaf",
				children: name
			}), /* @__PURE__ */ _jsx("span", {
				className: "text-xs leading-6 text-muted",
				children: description
			})]
		}, name))]
	});
}
export default withDocsI18n(ExtensionsPage, {
	page: "extensions",
	examples: {
		extensionDependencies: localDependencies,
		auth: authExample,
		authClient: authClientExample,
		security: securityExample,
		i18nConfig: i18nConfigExample,
		i18nPage: i18nPageExample,
		i18nLoader: i18nLoaderExample,
		lucide: lucideExample
	}
});

//# sourceMappingURL=extensoes.js.map
