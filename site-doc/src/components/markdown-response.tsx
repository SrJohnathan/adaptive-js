"server";

import { docsContent, type DocsContent } from "../content/locales";
import type { DocsLocale } from "../content/locale";
import { getSnippets } from "../content/snippets";

export type MarkdownPage =
  | "home"
  | "installation"
  | "fundamentals"
  | "reactivity"
  | "routing"
  | "serverActions"
  | "extensions"
  | "iconsPage"
  | "api"
  | "notFound";

export type MarkdownResponseProps = {
  page: MarkdownPage;
  locale: DocsLocale;
  examples?: Record<string, string>;
  status?: number;
};

function joinBlocks(...blocks: (string | undefined)[]) {
  return blocks.filter(Boolean).join("\n\n");
}

function document(title: string, description: string, ...body: string[]) {
  return `${joinBlocks(`# ${title}`, description, ...body)}\n`;
}

function section(title: string, description?: string, ...body: (string | undefined)[]) {
  return joinBlocks(`## ${title}`, description, ...body);
}

function code(value: string, language = "ts") {
  const fence = value.includes("```") ? "````" : "```";
  return `${fence}${language}\n${value.trimEnd()}\n${fence}`;
}

function bullets(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function titledItems(items: { title: string; text: string }[]) {
  return items.map((item) => joinBlocks(`### ${item.title}`, item.text)).join("\n\n");
}

function nestedLayers(layers: { title: string; subtitle: string; text: string }[]) {
  const lines: string[] = [];

  layers.forEach((layer, depth) => {
    const quote = "> ".repeat(depth + 1);
    if (depth > 0) lines.push("> ".repeat(depth).trimEnd());
    lines.push(`${quote}**${layer.title}** · ${layer.subtitle}`);
    lines.push(quote.trimEnd());
    lines.push(`${quote}${layer.text}`);
  });

  return lines.join("\n");
}

function layerTree(layers: { title: string; subtitle: string }[]) {
  return layers
    .map((layer, depth) => `${"    ".repeat(depth)}${depth === 0 ? "" : "└── "}${layer.title} (${layer.subtitle})`)
    .join("\n");
}

function callout(title: string, ...texts: string[]) {
  return texts.map((text) => `> **${title}**\n>\n> ${text.replace(/\n/g, "\n> ")}`).join("\n>\n");
}

function table(headers: string[], rows: string[][]) {
  const escape = (value: string) => value.replace(/\|/g, "\\|").replace(/\n/g, " ");
  return [
    `| ${headers.map(escape).join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(escape).join(" | ")} |`),
  ].join("\n");
}

function buildMarkdown(
  page: MarkdownPage,
  content: DocsContent,
  snippets: Record<string, string>,
  examples: Record<string, string>,
) {
  switch (page) {
    case "home": {
      const c = content.home;
      return document(
        `${c.heroTitle} ${c.heroAccent}`,
        c.heroDescription,
        code(c.counterCode, "tsx"),
        section(c.architecture.title, c.architecture.description, titledItems(c.architecture.items)),
        section(c.included.title, c.included.description, titledItems(c.included.items)),
        section(c.demo.title, c.demo.description),
        section(c.local.title, c.local.description, titledItems(c.local.steps), callout(c.local.calloutTitle, c.local.calloutText)),
        section(c.cta.title, c.cta.description, `[${c.cta.button}](/instalacao)`),
      );
    }

    case "installation": {
      const c = content.installation;
      return document(
        c.title,
        c.description,
        section(
          c.project.title,
          c.project.description,
          code(c.project.commands, "bash"),
          c.project.text,
        ),
        section(
          c.files.title,
          c.files.description,
          examples.filesTree ? code(examples.filesTree, "text") : undefined,
          c.files.envText,
          code(snippets.indexHtml, "html"),
          c.files.counterText,
          code(snippets.counter, "tsx"),
        ),
        section(c.tailwind.title, c.tailwind.description, code(snippets.tailwindCss, "css"), c.tailwind.text),
        section(
          c.run.title,
          c.run.description,
          code(c.run.commands, "bash"),
          c.run.text,
          `[${c.run.next}](/fundamentos) · [${c.run.action}](/server-actions)`,
        ),
        section(
          c.presets.title,
          c.presets.description,
          code(c.presets.commands, "bash"),
          c.presets.text,
          joinBlocks(`### ${c.presets.tableTitle}`, table(c.presets.tableHead, c.presets.table.map((row) => [row.preset, row.runtime, row.output]))),
          joinBlocks(`### ${c.presets.detectTitle}`, c.presets.detectText),
          bullets(c.presets.notes),
        ),
      );
    }

    case "fundamentals": {
      const c = content.fundamentals;
      const modes = content.demos.directive;
      return document(
        c.title,
        c.description,
        section(c.model.title, c.model.description, c.model.paragraphs.join("\n\n")),
        section(
          c.layers.title,
          c.layers.description,
          joinBlocks(
            `### ${c.directives.title}`,
            c.directives.description,
            ...Object.values(modes).map((mode) => joinBlocks(
              `#### ${mode.label}`,
              `**${mode.eyebrow}**`,
              mode.description,
              code(mode.code, "ts"),
              `*${mode.timing}*`,
            )),
          ),
          joinBlocks(
            `### ${c.layers.diagramTitle}`,
            nestedLayers(c.layers.layers),
            code(layerTree(c.layers.layers), "text"),
            c.layers.intro,
          ),
          joinBlocks(
            `### ${c.layers.flowTitle}`,
            c.layers.steps.map((step, index) => `${index + 1}. **${step.title}** — ${step.text}`).join("\n"),
          ),
          joinBlocks(`### ${c.layers.islandsTitle}`, c.layers.islandsText, titledItems(c.layers.islands)),
          callout(c.layers.calloutTitle, c.layers.calloutText),
        ),
        section(c.server.description, undefined, code(snippets.serverModule), c.server.text),
        section(c.hydrate.description, undefined, code(snippets.counter, "tsx"), c.hydrate.text),
        section(c.client.description, undefined, code(c.client.example, "tsx"), c.client.text),
        section(c.hydration.title, c.hydration.description, titledItems(c.hydration.items), callout(c.hydration.calloutTitle, c.hydration.calloutText)),
        section(c.boundaries.title, c.boundaries.description, code(c.boundaries.example, "tsx"), bullets(c.boundaries.items)),
        section(c.combinations.title, c.combinations.description, titledItems(c.combinations.items), c.combinations.text),
        section(c.mixed.title, c.mixed.description, code(c.mixed.example, "tsx")),
        section(c.rule.title, c.rule.description, bullets(c.rule.items), callout(c.rule.calloutTitle, c.rule.text)),
      );
    }

    case "reactivity": {
      const c = content.reactivity;
      return document(
        c.title,
        c.description,
        section(c.signal.title, c.signal.description, code(snippets.signalSnippet, "tsx"), c.signal.text),
        section(c.signal.inputTitle, c.signal.inputText, code(snippets.inputSnippet, "tsx")),
        section(c.signal.dynamicTitle, c.signal.dynamicText, code(snippets.dynamicPropsSnippet, "tsx")),
        section(c.memo.title, c.memo.description, code(snippets.memoSnippet, "tsx")),
        section(c.store.title, c.store.description, code(snippets.storeSnippet, "tsx"), c.store.text),
        section(c.effects.title, c.effects.description, code(snippets.eventsSnippet, "ts"), c.effects.text),
        section(
          c.effects.loopTitle,
          c.effects.loopText,
          joinBlocks(`**${c.effects.loopBadTitle}**`, code(snippets.effectLoopBadSnippet, "tsx")),
          joinBlocks(`**${c.effects.loopGoodTitle}**`, code(snippets.effectLoopGoodSnippet, "tsx")),
        ),
        section(
          c.thunks.title,
          c.thunks.description,
          code(snippets.thunkSnippet, "tsx"),
          callout(c.thunks.calloutTitle, c.thunks.calloutText),
          c.thunks.text,
        ),
        section(
          c.tracking.title,
          c.tracking.description,
          c.tracking.paragraphs.join("\n\n"),
          callout(c.tracking.ruleTitle, c.tracking.rule),
          joinBlocks(`**${c.tracking.inactiveTitle}**`, code(snippets.inactiveTrackingSnippet, "tsx")),
          joinBlocks(`**${c.tracking.activeTitle}**`, code(snippets.activeTrackingSnippet, "tsx")),
        ),
        section(
          c.props.title,
          c.props.description,
          joinBlocks(`**${c.props.goodTitle}**`, code(snippets.componentPropSnippet, "tsx")),
          joinBlocks(`**${c.props.badTitle}**`, code(snippets.badComponentPropSnippet, "tsx")),
          c.props.text,
        ),
        section(
          c.transform.title,
          c.transform.description,
          code(snippets.thunkTransformSnippet, "tsx"),
          c.transform.text,
          joinBlocks(`### ${c.transform.involvedTitle}`, bullets(c.transform.involved)),
          joinBlocks(`### ${c.transform.preservedTitle}`, bullets(c.transform.preserved)),
          callout(c.transform.calloutTitle, c.transform.calloutText),
        ),
        section(
          c.handlers.title,
          c.handlers.description,
          callout(c.handlers.calloutTitle, c.handlers.calloutBroadcast, c.handlers.calloutScope),
          joinBlocks(`### ${c.handlers.howTitle}`, bullets(c.handlers.how)),
          joinBlocks(`### ${c.handlers.restrictionsTitle}`, bullets(c.handlers.restrictions)),
          joinBlocks(`### ${c.handlers.updatesTitle}`, c.handlers.updatesText, code(snippets.handlerSignalsSnippet, "tsx")),
          callout(c.handlers.cleanupTitle, c.handlers.cleanupText),
          joinBlocks(`### ${c.handlers.exampleTitle}`, c.handlers.exampleText, code(snippets.handlerSnippet, "tsx")),
        ),
      );
    }

    case "routing": {
      const c = content.routing;
      return document(
        c.title,
        c.description,
        section(c.files.title, c.files.description, code(snippets.fileRoutes, "text"), c.files.text),
        section(
          c.dynamic.title,
          c.dynamic.description,
          code(snippets.dynamicRoute, "tsx"),
          callout(c.dynamic.calloutTitle, code(`{ __type: "not-found" }`, "ts")),
        ),
        section(
          c.router.title,
          c.router.description,
          code(snippets.routerSnippet, "tsx"),
          bullets(c.router.rows.map(([api, description]) => `\`${api}\`: ${description}`)),
        ),
        section(c.navigation.title, c.navigation.description, titledItems(c.navigation.items)),
        section(
          c.notFound.title,
          c.notFound.description,
          code(c.notFound.example, "tsx"),
          c.notFound.text,
          `[${c.notFound.next}](/server-actions) · [${c.notFound.api}](/api#roteador)`,
        ),
      );
    }

    case "serverActions": {
      const c = content.serverActions;
      return document(
        c.title,
        c.description,
        section(
          c.define.title,
          c.define.description,
          joinBlocks(`### ${c.define.folder}`, code(snippets.actionConvention)),
          joinBlocks(`### ${c.define.directive}`, code(snippets.serverModule)),
          callout(c.define.calloutTitle, c.define.calloutText),
        ),
        section(c.call.title, c.call.description, code(snippets.clientCall, "tsx"), c.call.text),
        section(c.rpc.title, c.rpc.description, titledItems(c.rpc.items), callout(c.rpc.calloutTitle, c.rpc.calloutText)),
        section(c.security.title, c.security.description, bullets(c.security.items)),
        section(
          c.demo.title,
          c.demo.description,
          examples.actionDemo ? code(examples.actionDemo) : undefined,
        ),
        `[${c.api}](/api) · [${c.back}](/instalacao)`,
      );
    }

    case "extensions": {
      const c = content.extensions;
      return document(
        c.title,
        c.description,
        section(
          c.packageSection.title,
          c.packageSection.description,
          table([c.packageSection.package, c.packageSection.responsibility], c.packages),
          examples.extensionDependencies ? code(examples.extensionDependencies, "json") : undefined,
          callout(c.packageSection.calloutTitle, c.packageSection.calloutText),
        ),
        section(
          "@adaptive-js/components",
          c.components.description,
          table([c.api, c.descriptionLabel], c.componentsApi),
          c.components.text,
          joinBlocks("### Conditional UI: Reveal", c.components.revealText, bullets(c.components.revealItems), code(snippets.revealSnippet, "tsx")),
        ),
        section(
          "@adaptive-js/extension-auth",
          c.auth.description,
          table([c.api, c.descriptionLabel], c.authApi),
          examples.auth ? code(examples.auth) : undefined,
          examples.authClient ? code(examples.authClient, "tsx") : undefined,
          callout(c.auth.calloutTitle, c.auth.calloutText),
          c.auth.memoryText,
        ),
        section(
          "@adaptive-js/extension-security",
          c.security.description,
          table([c.api, c.descriptionLabel], c.securityApi),
          examples.security ? code(examples.security) : undefined,
          c.security.exports,
          callout(c.security.calloutTitle, c.security.calloutText),
        ),
        section(
          "@adaptive-js/extension-i18n",
          c.i18n.description,
          table([c.api, c.descriptionLabel], c.i18nApi),
          bullets(c.i18n.items),
          joinBlocks(
            `### ${c.i18n.loaderTitle}`,
            c.i18n.loaderText,
            examples.i18nConfig ? code(examples.i18nConfig) : undefined,
            examples.i18nPage ? code(examples.i18nPage, "tsx") : undefined,
            examples.i18nLoader ? code(examples.i18nLoader) : undefined,
          ),
          callout(c.i18n.loaderCalloutTitle, c.i18n.loaderCalloutText),
        ),
        section(
          "@adaptive-js/extension-lucide-animation-icons",
          c.lucide.description,
          bullets(c.lucide.items),
          examples.lucide ? code(examples.lucide, "tsx") : undefined,
          `[${c.lucide.gallery}](/icones) · [${c.lucide.api}](/api)`,
        ),
      );
    }

    case "iconsPage": {
      const c = content.iconsPage;
      return document(
        c.title,
        c.description,
        callout(c.calloutTitle, c.calloutText),
        section(c.gallery.title, c.gallery.description),
        section(
          c.usage.title,
          c.usage.description,
          examples.iconDependency ? code(examples.iconDependency, "json") : undefined,
          examples.iconExample ? code(examples.iconExample, "tsx") : undefined,
          c.usage.text,
          examples.controlledIconExample ? code(examples.controlledIconExample, "tsx") : undefined,
          bullets(c.usage.items),
        ),
        `[${c.packageDocs}](/extensoes#lucide) · [${c.api}](/api)`,
      );
    }

    case "api": {
      const c = content.api;
      return document(
        c.title,
        c.description,
        callout(c.importCalloutTitle, c.importCalloutText),
        section(c.runtime.title, c.runtime.description, table([c.apiLabel, c.descriptionLabel], c.runtimeApi)),
        section(
          c.router.title,
          c.router.description,
          table([c.apiLabel, c.descriptionLabel], c.routerApi),
          code(`const router = useRouter();\n\n<p>{() => router.pathname()}</p>\n<p>{() => JSON.stringify(router.query())}</p>`, "tsx"),
        ),
        section(c.packagesSection.title, c.packagesSection.description, table([c.packageLabel, c.responsibilityLabel], c.packages)),
        section(
          c.tools.title,
          c.tools.description,
          bullets([`**adaptive dev .** — ${c.tools.dev}`, `**adaptive build .** — ${c.tools.build}`]),
          callout(c.tools.calloutTitle, c.tools.calloutText),
          c.tools.transform,
          c.tools.config,
          code(snippets.adaptiveConfig),
        ),
        `[${c.tools.setup}](/instalacao) · [${c.tools.home}](/)`,
      );
    }

    case "notFound": {
      const c = content.notFound;
      return document(c.title, c.description, `[${c.home}](/) · [${c.api}](/api)`);
    }
  }
}

export function MarkdownResponse({ page, locale, examples = {}, status = 200 }: MarkdownResponseProps) {
  const markdown = buildMarkdown(page, docsContent[locale], getSnippets(locale), examples);

  return new Response(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
