import { createI18n, defineMessages } from "@adaptive-js/extension-i18n";
import { docsContent } from "./content/locales.js";
import { getSnippets } from "./content/snippets.js";
import { isMarkdownRequest, resolveDocsLocale } from "./content/locale.js";
import { MarkdownResponse } from "./components/markdown-response.js";
import { jsx as _jsx } from "@adaptive-js/web/jsx-runtime";
const messages = defineMessages({
	"pt-br": {
		skip: "Pular para o conteúdo",
		home: "AdaptiveJS — início",
		guide: "Guia",
		docs: "Docs",
		presentationEyebrow: "SSR · DOM-first · reatividade granular",
		presentationOpenDocs: "Abrir documentação",
		presentationExplore: "Explorar a reatividade",
		presentationLive: "Reatividade em tempo real",
		presentationLiveDescription: "Um signal atualiza memo, efeito e DOM sem renderizar a página inteira.",
		presentationPause: "Pausar",
		presentationPlay: "Retomar",
		presentationReset: "Reiniciar",
		presentationUpdates: "atualizações",
		presentationSignal: "signal",
		presentationMemo: "memo",
		presentationEffect: "effect",
		presentationDom: "DOM",
		presentationFlowTitle: "Um estado. Todos os limites.",
		presentationFlowText: "O HTML chega pronto do servidor. A hidratação conecta eventos e bindings ao DOM existente, e cada signal atualiza apenas o trecho que depende dele.",
		presentationFinalTitle: "A documentação também é uma aplicação AdaptiveJS.",
		presentationFinalDescription: "Entre para ver rotas, diretivas, ícones e demonstrações reativas funcionando no próprio site.",
		presentationProofSsr: "SSR real",
		presentationProofDom: "DOM preservado",
		presentationProofMotion: "Reatividade granular",
		icons: "Ícones",
		installation: "Instalação",
		mainNavigation: "Navegação principal",
		documentationNavigation: "Navegação da documentação",
		onThisPage: "Nesta página",
		setupCard: "Configure seu primeiro projeto local.",
		localPackages: "Pacotes locais",
		localPackagesDescription: "Este checkout ainda não está no npm. Use create-adaptive-app --local e dependências file:.",
		viewInstallation: "Ver instalação",
		footerTagline: "Documentação do framework local.",
		experimental: "Experimental",
		apiReference: "Referência da API",
		search: "Buscar na documentação",
		searchPlaceholder: "Busque por signal, rotas, Tailwind…",
		searchTerm: "Termo de busca",
		closeSearch: "Fechar busca",
		noResults: "Nenhum resultado",
		noResultsHint: "Tente “diretiva”, “signal” ou “instalação”.",
		localDocs: "Documentação local · AdaptiveJS",
		escToClose: "para fechar",
		mobileOpen: "Abrir menu",
		mobileClose: "Fechar menu",
		mobileNavigation: "Navegação móvel",
		mitExperimental: "MIT · experimental",
		learnMore: "Saiba mais",
		copy: "Copiar",
		copied: "Copiado!",
		copyFailed: "Falhou",
		language: "Idioma do site",
		switchToPortuguese: "Mudar site para português",
		switchToEnglish: "Mudar site para inglês",
		monorepoRoot: "na raiz do monorepo",
		correctComposition: "composição correta",
		reactiveReadingExample: "exemplo de leitura reativa",
		localDependency: "package.json · dependência local",
		localDependencies: "package.json · dependências locais"
	},
	en: {
		skip: "Skip to content",
		home: "AdaptiveJS — home",
		guide: "Guide",
		docs: "Docs",
		presentationEyebrow: "SSR · DOM-first · fine-grained reactivity",
		presentationOpenDocs: "Open documentation",
		presentationExplore: "Explore reactivity",
		presentationLive: "Reactivity in real time",
		presentationLiveDescription: "One signal updates memo, effect and DOM without rerendering the whole page.",
		presentationPause: "Pause",
		presentationPlay: "Resume",
		presentationReset: "Reset",
		presentationUpdates: "updates",
		presentationSignal: "signal",
		presentationMemo: "memo",
		presentationEffect: "effect",
		presentationDom: "DOM",
		presentationFlowTitle: "One state. Every boundary.",
		presentationFlowText: "HTML arrives ready from the server. Hydration connects events and bindings to the existing DOM, and each signal updates only the fragment that depends on it.",
		presentationFinalTitle: "The documentation is an AdaptiveJS application too.",
		presentationFinalDescription: "Step inside to see routes, directives, icons and reactive demos running on the site itself.",
		presentationProofSsr: "Real SSR",
		presentationProofDom: "Preserved DOM",
		presentationProofMotion: "Fine-grained reactivity",
		icons: "Icons",
		installation: "Installation",
		mainNavigation: "Main navigation",
		documentationNavigation: "Documentation navigation",
		onThisPage: "On this page",
		setupCard: "Set up your first local project.",
		localPackages: "Local packages",
		localPackagesDescription: "This checkout is not on npm yet. Use create-adaptive-app --local and file: dependencies.",
		viewInstallation: "View installation",
		footerTagline: "Documentation for the local framework.",
		experimental: "Experimental",
		apiReference: "API reference",
		search: "Search documentation",
		searchPlaceholder: "Search signals, routes, Tailwind…",
		searchTerm: "Search term",
		closeSearch: "Close search",
		noResults: "No results",
		noResultsHint: "Try “directive”, “signal”, or “installation”.",
		localDocs: "Local documentation · AdaptiveJS",
		escToClose: "to close",
		mobileOpen: "Open menu",
		mobileClose: "Close menu",
		mobileNavigation: "Mobile navigation",
		mitExperimental: "MIT · experimental",
		learnMore: "Learn more",
		copy: "Copy",
		copied: "Copied!",
		copyFailed: "Failed",
		language: "Site language",
		switchToPortuguese: "Switch site to Portuguese",
		switchToEnglish: "Switch site to English",
		monorepoRoot: "at the monorepo root",
		correctComposition: "correct composition",
		reactiveReadingExample: "reactive reading example",
		localDependency: "package.json · local dependency",
		localDependencies: "package.json · local dependencies"
	}
});
const { I18nProvider, useI18n } = createI18n({
	locale: "pt-br",
	fallbackLocale: "pt-br",
	messages
});
export function useDocsI18n() {
	return useI18n();
}
export function useDocsContent() {
	const i18n = useDocsI18n();
	return docsContent[i18n.locale()];
}
export function useDocsSnippets() {
	return getSnippets(useDocsI18n().locale());
}
export function withDocsI18n(Page, markdown) {
	return function LocalizedPage(props) {
		const locale = resolveDocsLocale(props);
		if (markdown && isMarkdownRequest(props)) {
			return MarkdownResponse({
				page: markdown.page,
				locale,
				examples: markdown.examples,
				status: markdown.status
			});
		}
		return /* @__PURE__ */ _jsx(I18nProvider, {
			locale,
			fallbackLocale: "pt-br",
			messages,
			children: /* @__PURE__ */ _jsx(Page, { ...props })
		});
	};
}

//# sourceMappingURL=i18n.js.map
