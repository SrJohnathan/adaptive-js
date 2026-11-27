import { AuroraBackground } from "../components/aurora-background.js";
import { Icon } from "../components/icon.js";
import { ReactivityShowcase } from "../components/reactivity-showcase.js";
import { SiteShell } from "../components/site-shell.js";
import { Pill } from "../components/ui.js";
import { useDocsContent, useDocsI18n, withDocsI18n } from "../i18n.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const SITE_NAME = "AdaptiveJS";
const OG_IMAGE = "/og-image.png";
const SHARING = {
	ptbr: {
		locale: "pt_BR",
		title: "AdaptiveJS — A web que começa no servidor.",
		description: "AdaptiveJS combina SSR, hidratação DOM-first e reatividade granular. Você decide o que fica no servidor, o que hidrata e o que nasce no navegador."
	},
	en: {
		locale: "en_US",
		title: "AdaptiveJS — The web starts on the server.",
		description: "AdaptiveJS combines SSR, DOM-first hydration and fine-grained reactivity. You decide what stays on the server, what hydrates and what is born in the browser."
	}
};
function resolveSiteOrigin(url) {
	const configured = process.env.SITE_URL?.trim();
	if (configured) return configured.replace(/\/+$/, "");
	try {
		return new URL(url, "http://localhost").origin;
	} catch {
		return "";
	}
}
/**
* Metadados de compartilhamento (Open Graph e Twitter Card) da home.
* O AdaptiveJS injeta estas tags no `<head>` do HTML renderizado no servidor.
*/
export function generateMetadata({ url, pathname, params, query }) {
	const language = String(query.lang ?? query.locale ?? "").toLowerCase();
	const copy = language.startsWith("en") ? SHARING.en : SHARING.ptbr;
	const origin = resolveSiteOrigin(url);
	const image = origin ? `${origin}${OG_IMAGE}` : OG_IMAGE;
	const canonical = origin ? `${origin}/` : undefined;
	return {
		image,
		url: canonical,
		canonical,
		siteName: SITE_NAME,
		locale: copy.locale,
		type: "website",
		openGraph: {
			title: copy.title,
			description: copy.description,
			image,
			url: canonical,
			siteName: SITE_NAME,
			locale: copy.locale,
			type: "website"
		},
		twitter: {
			card: "summary_large_image",
			title: copy.title,
			description: copy.description,
			image
		}
	};
}
function PresentationPage() {
	const c = useDocsContent().home;
	const { t } = useDocsI18n();
	const flow = [
		{
			icon: "server",
			title: t("presentationProofSsr"),
			text: c.architecture.items[0].text
		},
		{
			icon: "code",
			title: t("presentationProofDom"),
			text: c.architecture.items[1].text
		},
		{
			icon: "signal",
			title: t("presentationProofMotion"),
			text: c.architecture.items[2].text
		}
	];
	return /* @__PURE__ */ _jsx(SiteShell, {
		currentPath: "/",
		minimal: true,
		children: /* @__PURE__ */ _jsxs("div", {
			className: "relative isolate",
			children: [/* @__PURE__ */ _jsx(AuroraBackground, {
				fullViewport: true,
				starCount: 120,
				pulseDuration: 16,
				className: "opacity-35"
			}), /* @__PURE__ */ _jsxs("div", {
				className: "relative z-10",
				children: [
					/* @__PURE__ */ _jsx("section", {
						className: "relative px-0 pb-24 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24",
						children: /* @__PURE__ */ _jsxs("div", {
							className: "mx-auto max-w-5xl text-center",
							children: [
								/* @__PURE__ */ _jsx("div", {
									className: "mb-7 flex justify-center",
									children: /* @__PURE__ */ _jsx(Pill, {
										tone: "lime",
										children: t("presentationEyebrow")
									})
								}),
								/* @__PURE__ */ _jsxs("h1", {
									className: "mx-auto max-w-5xl text-[2.9rem] font-bold leading-[0.98] tracking-[-0.06em] text-ink sm:text-6xl lg:text-[5.4rem]",
									children: [
										c.heroTitle,
										" ",
										/* @__PURE__ */ _jsx("span", {
											className: "text-leaf",
											children: c.heroAccent
										})
									]
								}),
								/* @__PURE__ */ _jsx("p", {
									className: "mx-auto mt-7 max-w-3xl text-base leading-8 text-muted sm:text-lg",
									children: c.heroDescription
								}),
								/* @__PURE__ */ _jsxs("div", {
									className: "mt-9 flex flex-wrap justify-center gap-3",
									children: [/* @__PURE__ */ _jsxs("a", {
										href: "/docs",
										className: "material-button material-button-primary h-12 px-6",
										children: [
											t("presentationOpenDocs"),
											" ",
											/* @__PURE__ */ _jsx(Icon, {
												name: "arrow-right",
												size: 16
											})
										]
									}), /* @__PURE__ */ _jsxs("a", {
										href: "#reatividade",
										className: "material-button material-button-secondary h-12 px-6",
										children: [
											/* @__PURE__ */ _jsx(Icon, {
												name: "signal",
												size: 16,
												className: "text-leaf"
											}),
											" ",
											t("presentationExplore")
										]
									})]
								}),
								/* @__PURE__ */ _jsxs("div", {
									className: "mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-outline border-t border-outline pt-6 text-center",
									children: [
										/* @__PURE__ */ _jsxs("div", {
											className: "px-2",
											children: [/* @__PURE__ */ _jsx("strong", {
												className: "block font-mono text-lg font-bold text-lime",
												children: "SSR"
											}), /* @__PURE__ */ _jsx("span", {
												className: "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted",
												children: t("presentationProofSsr")
											})]
										}),
										/* @__PURE__ */ _jsxs("div", {
											className: "px-2",
											children: [/* @__PURE__ */ _jsx("strong", {
												className: "block font-mono text-lg font-bold text-lime",
												children: "DOM"
											}), /* @__PURE__ */ _jsx("span", {
												className: "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted",
												children: t("presentationProofDom")
											})]
										}),
										/* @__PURE__ */ _jsxs("div", {
											className: "px-2",
											children: [/* @__PURE__ */ _jsx("strong", {
												className: "block font-mono text-lg font-bold text-lime",
												children: "signal"
											}), /* @__PURE__ */ _jsx("span", {
												className: "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted",
												children: t("presentationProofMotion")
											})]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ _jsx("section", {
						id: "reatividade",
						className: "relative z-10 -mt-10 scroll-mt-24",
						children: /* @__PURE__ */ _jsx(ReactivityShowcase, { labels: {
							title: t("presentationLive"),
							description: t("presentationLiveDescription"),
							pause: t("presentationPause"),
							play: t("presentationPlay"),
							reset: t("presentationReset"),
							updates: t("presentationUpdates"),
							signal: t("presentationSignal"),
							memo: t("presentationMemo"),
							effect: t("presentationEffect"),
							dom: t("presentationDom")
						} })
					}),
					/* @__PURE__ */ _jsxs("section", {
						className: "my-20",
						children: [/* @__PURE__ */ _jsxs("div", {
							className: "max-w-3xl",
							children: [
								/* @__PURE__ */ _jsx("p", {
									className: "text-[0.62rem] font-bold uppercase tracking-[0.18em] text-leaf",
									children: t("presentationEyebrow")
								}),
								/* @__PURE__ */ _jsx("h2", {
									className: "mt-4 text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl",
									children: t("presentationFlowTitle")
								}),
								/* @__PURE__ */ _jsx("p", {
									className: "mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base",
									children: t("presentationFlowText")
								})
							]
						}), /* @__PURE__ */ _jsx("div", {
							className: "mt-10 grid gap-8 md:grid-cols-3",
							children: flow.map((item, index) => /* @__PURE__ */ _jsxs("div", {
								className: "border-t border-outline pt-6",
								children: [
									/* @__PURE__ */ _jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ _jsx("span", {
											className: "flex h-10 w-10 items-center justify-center rounded-xl border border-outline bg-surface-container text-lime shadow-elevation-1",
											children: /* @__PURE__ */ _jsx(Icon, {
												name: item.icon,
												size: 18
											})
										}), /* @__PURE__ */ _jsxs("span", {
											className: "font-mono text-xs font-bold text-leaf",
											children: ["0", index + 1]
										})]
									}),
									/* @__PURE__ */ _jsx("h3", {
										className: "mt-5 text-base font-bold text-ink",
										children: item.title
									}),
									/* @__PURE__ */ _jsx("p", {
										className: "mt-2 text-sm leading-6 text-muted",
										children: item.text
									})
								]
							}, item.title))
						})]
					}),
					/* @__PURE__ */ _jsx("section", {
						className: "not-prose overflow-hidden rounded-[2rem] border border-leaf/30 bg-primary px-6 py-10 text-white shadow-elevation-3 sm:px-10",
						children: /* @__PURE__ */ _jsxs("div", {
							className: "flex flex-col gap-7 md:flex-row md:items-center md:justify-between",
							children: [/* @__PURE__ */ _jsxs("div", { children: [
								/* @__PURE__ */ _jsx(Pill, {
									tone: "lime",
									children: "AdaptiveJS"
								}),
								/* @__PURE__ */ _jsx("h2", {
									className: "mt-4 max-w-2xl text-3xl font-bold tracking-[-0.04em]",
									children: t("presentationFinalTitle")
								}),
								/* @__PURE__ */ _jsx("p", {
									className: "mt-3 max-w-xl text-sm leading-7 text-white/70",
									children: t("presentationFinalDescription")
								})
							] }), /* @__PURE__ */ _jsxs("a", {
								href: "/docs",
								className: "material-button h-12 shrink-0 bg-primary-container px-6 text-primary shadow-elevation-2 hover:bg-lime",
								children: [
									t("presentationOpenDocs"),
									" ",
									/* @__PURE__ */ _jsx(Icon, {
										name: "arrow-up-right",
										size: 16
									})
								]
							})]
						})
					})
				]
			})]
		})
	});
}
export default withDocsI18n(PresentationPage, { page: "home" });

//# sourceMappingURL=index.js.map
