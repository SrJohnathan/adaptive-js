export const DOCS_LOCALE_COOKIE = "adaptive_docs_locale";
export function normalizeDocsLocale(value) {
	if (!value) return null;
	const normalized = value.trim().replace(/_/g, "-").toLowerCase();
	if (normalized === "pt" || normalized.startsWith("pt-")) return "pt-br";
	if (normalized === "en" || normalized.startsWith("en-")) return "en";
	return null;
}
function getHeader(headers, name) {
	if (!headers) return null;
	if (typeof headers.get === "function") {
		return headers.get(name);
	}
	const record = headers;
	const key = Object.keys(record).find((entry) => entry.toLowerCase() === name.toLowerCase());
	const value = key ? record[key] : undefined;
	return Array.isArray(value) ? value[0] ?? null : value ?? null;
}
function getCookie(request, name) {
	const cookieHeader = getHeader(request?.headers, "cookie");
	if (!cookieHeader) return null;
	for (const part of cookieHeader.split(";")) {
		const [key, ...value] = part.trim().split("=");
		if (key !== name) continue;
		try {
			return decodeURIComponent(value.join("="));
		} catch {
			return null;
		}
	}
	return null;
}
function resolveAcceptedLanguage(header) {
	if (!header) return null;
	const accepted = header.split(",").map((part) => {
		const [tag, ...parameters] = part.trim().split(";");
		const quality = parameters.find((parameter) => parameter.trim().startsWith("q="));
		const parsedQuality = quality ? Number(quality.trim().slice(2)) : 1;
		return {
			tag,
			quality: Number.isFinite(parsedQuality) ? parsedQuality : 0
		};
	}).filter((entry) => entry.quality > 0).sort((left, right) => right.quality - left.quality);
	for (const entry of accepted) {
		const locale = normalizeDocsLocale(entry.tag);
		if (locale) return locale;
	}
	return null;
}
export function isMarkdownRequest(context = {}) {
	const type = context.query?.type?.toLowerCase();
	return type === "readme" || type === "markdown";
}
export function resolveDocsLocale(context = {}) {
	for (const requested of [context.query?.lang, context.query?.locale]) {
		const locale = normalizeDocsLocale(requested);
		if (locale) return locale;
	}
	if (isMarkdownRequest(context)) return "en";
	const saved = normalizeDocsLocale(getCookie(context.request, DOCS_LOCALE_COOKIE));
	if (saved) return saved;
	return resolveAcceptedLanguage(getHeader(context.request?.headers, "accept-language")) ?? "pt-br";
}

//# sourceMappingURL=locale.js.map
