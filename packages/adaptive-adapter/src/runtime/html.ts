export const FALLBACK_TEMPLATE =
  `<!doctype html><html><head><!--adaptive-head--><!--hydration-script--></head>` +
  `<body><div id="root"><!--app-html--></div></body></html>`;

/** JSON seguro para dentro de <script>: impede `</script>` e quebras U+2028/2029. */
export function serializeForScript(value: unknown): string {
  return JSON.stringify(value ?? null)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function escapeHtml(value: unknown): string {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function escapeAttribute(value: unknown): string {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

/** `String.replace` com função: evita que `$&`, `$'` etc. no HTML sejam interpretados. */
const replaceOnce = (src: string, token: string, value: string) => src.replace(token, () => value);

export interface InjectOptions {
  template: string;
  html: string;
  hydrationScript: string;
  clientEntries: string[];
  clientStyles: string[];
  headHtml?: string;
}

export function injectIntoTemplate(o: InjectOptions): string {
  const withHtml = o.template.includes("<!--app-html-->")
    ? replaceOnce(o.template, "<!--app-html-->", o.html)
    : replaceOnce(o.template, "</body>", `<div id="root">${o.html}</div></body>`);

  const styleLinks = o.clientStyles
    .map((href) => `<link rel="stylesheet" href="${escapeAttribute(href)}">`)
    .join("");
  const headBlock = `${o.headHtml ?? ""}${styleLinks}`;

  const withHead = !headBlock
    ? withHtml
    : withHtml.includes("<!--adaptive-head-->")
      ? replaceOnce(withHtml, "<!--adaptive-head-->", headBlock)
      : replaceOnce(withHtml, "</head>", `${headBlock}</head>`);

  const scripts =
    o.hydrationScript +
    o.clientEntries.map((src) => `<script type="module" src="${escapeAttribute(src)}"></script>`).join("");

  return withHead.includes("<!--hydration-script-->")
    ? replaceOnce(withHead, "<!--hydration-script-->", scripts)
    : replaceOnce(withHead, "</body>", `${scripts}</body>`);
}

export function applyAssetVersion(html: string, version: string | null): string {
  if (!version) return html;
  return html.replace(/\b(href|src)="(\/[^"#]*)"/g, (_m, attr: string, url: string) => {
    if (!shouldVersionAssetUrl(url)) return `${attr}="${url}"`;
    return `${attr}="${url}${url.includes("?") ? "&" : "?"}v=${version}"`;
  });
}

function shouldVersionAssetUrl(url: string): boolean {
  if (url.startsWith("//") || url.startsWith("/#") || url.startsWith("/?")) return false;
  if (url.startsWith("/_adaptive/")) return true;
  return /\.[a-z0-9]+($|\?)/i.test(url);
}

export function parseUrl(fullUrl: string) {
  const url = new URL(fullUrl, "http://adaptive.local");
  const query: Record<string, string> = {};
  for (const [k, v] of url.searchParams.entries()) query[k] = v;
  return { pathname: url.pathname, query };
}

/* ───────────────────────────── Metadata ───────────────────────────── */

const meta = (attr: "name" | "property", key: string, value?: string | null) =>
  value ? `<meta ${attr}="${key}" content="${escapeAttribute(value)}" />` : "";

export function renderMetadataTags(m: any): string {
  if (!m) return "";
  const keywords = Array.isArray(m.keywords) ? m.keywords.join(", ") : m.keywords;
  const og = m.openGraph ?? {};
  const tw = m.twitter ?? {};

  return [
    m.title ? `<title>${escapeHtml(m.title)}</title>` : "",
    meta("name", "description", m.description),
    meta("name", "theme-color", m.themeColor),
    meta("name", "robots", m.robots),
    meta("name", "keywords", keywords),
    m.canonical ? `<link rel="canonical" href="${escapeAttribute(m.canonical)}" />` : "",
    meta("property", "og:title", og.title ?? m.title),
    meta("property", "og:description", og.description ?? m.description),
    meta("property", "og:image", og.image ?? m.image),
    meta("property", "og:url", og.url ?? m.url),
    meta("property", "og:type", og.type ?? m.type),
    meta("property", "og:site_name", og.siteName ?? m.siteName),
    meta("property", "og:locale", og.locale ?? m.locale),
    meta("name", "twitter:card", tw.card ?? "summary_large_image"),
    meta("name", "twitter:title", tw.title ?? m.title),
    meta("name", "twitter:description", tw.description ?? m.description),
    meta("name", "twitter:image", tw.image ?? m.image),
    meta("name", "twitter:site", tw.site),
    meta("name", "twitter:creator", tw.creator),
  ].filter(Boolean).join("");
}
