import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";
import { signal } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const messages = defineMessages({
	"pt-br": {
		greeting: "Olá, {name}!",
		items: "Você tem {count} itens.",
		fallback: "Este texto existe apenas no idioma de fallback."
	},
	en: {
		greeting: "Hello, {name}!",
		items: "You have {count} items.",
		fallback: "This text only exists in the fallback language."
	},
	es: {
		greeting: "¡Hola, {name}!",
		items: "Tienes {count} elementos."
	}
});
const { I18nProvider, useI18n } = createI18n({
	locale: "pt-br",
	fallbackLocale: "en",
	messages
});
const locales = [
	{
		code: "pt-br",
		label: "Português"
	},
	{
		code: "en",
		label: "English"
	},
	{
		code: "es",
		label: "Español"
	}
];
function LanguageSwitcher({ activeLanguage }) {
	const i18n = useI18n();
	return /* @__PURE__ */ _jsxs("div", { children: [
		/* @__PURE__ */ _jsx("p", {
			className: "text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted",
			children: activeLanguage
		}),
		/* @__PURE__ */ _jsx("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: locales.map((locale) => /* @__PURE__ */ _jsx("button", {
				type: "button",
				onClick: () => i18n.setLocale(locale.code),
				className: () => `rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors duration-200 ease-standard ${i18n.locale() === locale.code ? "border-primary bg-primary text-on-primary" : "border-outline bg-surface text-on-surface-variant hover:border-outline-strong hover:text-on-surface"}`,
				children: locale.label
			}, locale.code))
		}),
		/* @__PURE__ */ _jsxs("div", {
			className: "mt-5 rounded-xl bg-[#122d26] px-4 py-3 font-mono text-[0.68rem] leading-6 text-[#d8e8dd]",
			children: [
				"locale: ",
				/* @__PURE__ */ _jsx("span", {
					className: "text-emerald-300",
					children: () => i18n.locale()
				}),
				/* @__PURE__ */ _jsx("br", {}),
				"fallback: ",
				/* @__PURE__ */ _jsx("span", {
					className: "text-emerald-300",
					children: () => i18n.fallbackLocale()
				})
			]
		})
	] });
}
function TranslationPreview({ labels }) {
	const i18n = useI18n();
	const [quantity, setQuantity] = signal(3);
	return /* @__PURE__ */ _jsxs("div", {
		className: "border-t border-outline pt-5",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ _jsx("p", {
					className: "text-[0.62rem] font-bold uppercase tracking-[0.16em] text-leaf",
					children: labels.reactiveTranslation
				}), /* @__PURE__ */ _jsx(Icon, {
					name: "book",
					size: 16,
					className: "text-leaf"
				})]
			}),
			/* @__PURE__ */ _jsx("p", {
				"aria-live": "polite",
				className: "mt-5 text-2xl font-bold tracking-[-0.03em] text-on-surface",
				children: () => i18n.t("greeting", { name: "Ada" })
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "mt-5 flex items-center gap-3",
				children: [
					/* @__PURE__ */ _jsx("button", {
						type: "button",
						onClick: () => setQuantity((value) => Math.max(0, value - 1)),
						className: "h-9 w-9 rounded-lg border border-outline bg-surface text-lg text-on-surface transition-colors hover:bg-surface-container",
						"aria-label": labels.decrement,
						children: "−"
					}),
					/* @__PURE__ */ _jsx("span", {
						className: "font-mono text-lg font-bold text-lime",
						children: () => quantity()
					}),
					/* @__PURE__ */ _jsx("button", {
						type: "button",
						onClick: () => setQuantity((value) => value + 1),
						className: "h-9 w-9 rounded-lg border border-outline bg-surface text-lg text-on-surface transition-colors hover:bg-surface-container",
						"aria-label": labels.increment,
						children: "+"
					})
				]
			}),
			/* @__PURE__ */ _jsx("p", {
				className: "mt-4 text-sm text-on-surface",
				children: () => i18n.t("items", { count: quantity() })
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "mt-5 border-t border-leaf/15 pt-4",
				children: [/* @__PURE__ */ _jsx("p", {
					className: "text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted",
					children: labels.fallback
				}), /* @__PURE__ */ _jsx("p", {
					className: "mt-1.5 text-xs leading-6 text-muted",
					children: () => i18n.t("fallback")
				})]
			})
		]
	});
}
export default function I18nDemo({ labels }) {
	return /* @__PURE__ */ _jsx(I18nProvider, { children: /* @__PURE__ */ _jsxs("div", {
		className: "not-prose my-7 overflow-hidden rounded-2xl border border-outline bg-surface shadow-elevation-2",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-surface-low px-5 py-3",
				children: [/* @__PURE__ */ _jsxs("div", {
					className: "flex items-center gap-2 text-xs font-bold text-ink",
					children: [
						/* @__PURE__ */ _jsx(Icon, {
							name: "book",
							size: 15,
							className: "text-leaf"
						}),
						" ",
						labels.title
					]
				}), /* @__PURE__ */ _jsx("span", {
					className: "rounded-full border border-outline bg-surface-container px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-lime",
					children: "\"hydrate\""
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "grid gap-6 p-5 sm:p-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ _jsx(LanguageSwitcher, { activeLanguage: labels.activeLanguage }), /* @__PURE__ */ _jsx(TranslationPreview, { labels })]
			}),
			/* @__PURE__ */ _jsx("div", {
				className: "border-t border-outline bg-surface-low px-5 py-3 text-[0.68rem] leading-5 text-on-surface-variant sm:px-6",
				children: labels.explanation
			})
		]
	}) });
}

//# sourceMappingURL=i18n-demo.__client_ssr.js.map
