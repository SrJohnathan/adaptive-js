import { CodeBlock } from "../components/code-block.js";
import { Icon } from "../components/icon.js";
import { LucideIconsShowcase } from "../components/lucide-icons-showcase.js";
import { SiteShell } from "../components/site-shell.js";
import { Callout, PageHeader, Section } from "../components/ui.js";
import { useDocsContent, useDocsI18n, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const localDependency = `{
  "dependencies": {
    "@adaptive-js/extension-lucide-animation-icons": "file:../../extension/lucide-animation-icons"
  }
}`;
const iconExample = `"hydrate";

import { BellIcon } from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  return (
    <button type="button" aria-label="Notifications">
      <BellIcon size={24} animateOnHover duration={900} />
    </button>
  );
}`;
const controlledExample = `"hydrate";

import { ref } from "@adaptive-js/web";
import {
  BellIcon,
  type AnimatedLucideIconHandle
} from "@adaptive-js/extension-lucide-animation-icons";

export default function Notifications() {
  const icon = ref<AnimatedLucideIconHandle>(null);

  return (
    <div>
      <BellIcon iconRef={icon} size={32} animateOnHover={false} />
      <button type="button" onClick={() => icon.current?.startAnimation()}>
        Animate
      </button>
      <button type="button" onClick={() => icon.current?.stopAnimation()}>
        Stop
      </button>
    </div>
  );
}`;
function IconsPage() {
	const { t } = useDocsI18n();
	const content = useDocsContent();
	const c = content.iconsPage;
	return /* @__PURE__ */ _jsxs(SiteShell, {
		currentPath: "/icones",
		toc: c.toc,
		children: [
			/* @__PURE__ */ _jsx(PageHeader, {
				eyebrow: c.eyebrow,
				title: c.title,
				description: c.description
			}),
			/* @__PURE__ */ _jsx(Callout, {
				title: c.calloutTitle,
				tone: "info",
				children: c.calloutText
			}),
			/* @__PURE__ */ _jsx(Section, {
				id: "galeria",
				number: "01",
				title: c.gallery.title,
				description: c.gallery.description,
				children: /* @__PURE__ */ _jsx(LucideIconsShowcase, { labels: content.demos.lucide })
			}),
			/* @__PURE__ */ _jsxs(Section, {
				id: "uso",
				number: "02",
				title: c.usage.title,
				description: c.usage.description,
				children: [
					/* @__PURE__ */ _jsx(CodeBlock, {
						language: "json",
						title: t("localDependency"),
						code: localDependency
					}),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "notifications.tsx",
						code: iconExample
					}),
					/* @__PURE__ */ _jsx("p", { children: c.usage.text }),
					/* @__PURE__ */ _jsx(CodeBlock, {
						title: "notifications-controlled.tsx",
						code: controlledExample
					}),
					/* @__PURE__ */ _jsx("ul", {
						className: "space-y-2 text-sm leading-7",
						children: c.usage.items.map((item) => /* @__PURE__ */ _jsx("li", { children: item }, item))
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "not-prose flex flex-wrap gap-3",
				children: [/* @__PURE__ */ _jsxs("a", {
					href: "/extensoes#lucide",
					className: "inline-flex items-center gap-2 rounded-xl border border-outline bg-surface px-4 py-3 text-xs font-bold text-ink",
					children: [
						c.packageDocs,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "arrow-right",
							size: 14,
							className: "text-leaf"
						})
					]
				}), /* @__PURE__ */ _jsxs("a", {
					href: "/api",
					className: "inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-lime",
					children: [
						c.api,
						" ",
						/* @__PURE__ */ _jsx(Icon, {
							name: "code",
							size: 14
						})
					]
				})]
			})
		]
	});
}
export default withDocsI18n(IconsPage, {
	page: "iconsPage",
	examples: {
		iconDependency: localDependency,
		iconExample,
		controlledIconExample: controlledExample
	}
});

//# sourceMappingURL=icones.js.map
