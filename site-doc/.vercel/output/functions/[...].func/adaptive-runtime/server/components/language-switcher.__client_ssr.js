import { setHtmlLanguage } from "@adaptive-js/extension-i18n";
import { init } from "@adaptive-js/web";
import { DOCS_LOCALE_COOKIE } from "../content/locale.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function LanguageSwitcher({ locale, labels }) {
	init(() => {
		setHtmlLanguage(locale);
	});
	function changeLocale(next) {
		if (next === locale) return;
		document.cookie = `${DOCS_LOCALE_COOKIE}=${encodeURIComponent(next)}; Path=/; Max-Age=31536000; SameSite=Lax`;
		setHtmlLanguage(next);
		const url = new URL(window.location.href);
		url.searchParams.delete("lang");
		url.searchParams.delete("locale");
		window.location.assign(`${url.pathname}${url.search}${url.hash}`);
	}
	return /* @__PURE__ */ _jsxs("div", {
		className: "flex h-9 items-center rounded-xl border border-outline bg-surface p-0.5 text-[0.65rem] font-bold shadow-elevation-1",
		role: "group",
		"aria-label": labels.language,
		children: [/* @__PURE__ */ _jsx("button", {
			type: "button",
			onClick: () => changeLocale("pt-br"),
			"aria-pressed": locale === "pt-br",
			"aria-label": labels.switchToPortuguese,
			className: `h-7 rounded-lg px-2 transition-colors duration-200 ease-standard ${locale === "pt-br" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`,
			children: "PT"
		}), /* @__PURE__ */ _jsx("button", {
			type: "button",
			onClick: () => changeLocale("en"),
			"aria-pressed": locale === "en",
			"aria-label": labels.switchToEnglish,
			className: `h-7 rounded-lg px-2 transition-colors duration-200 ease-standard ${locale === "en" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`,
			children: "EN"
		})]
	});
}

//# sourceMappingURL=language-switcher.__client_ssr.js.map
