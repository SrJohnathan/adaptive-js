import { useDocsI18n } from "../i18n.js";
import { CopyButton } from "./copy-button.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const tokenClasses = {
	comment: "text-slate-300 italic",
	string: "text-emerald-300",
	keyword: "text-fuchsia-300",
	number: "text-orange-300",
	tag: "text-amber-300",
	attribute: "text-sky-300",
	function: "text-sky-300",
	property: "text-violet-300",
	type: "text-cyan-300"
};
const scriptKeywords = "import|from|export|default|function|const|let|var|return|async|await|if|else|new|type|interface|extends|implements|as|in|of|for|while|switch|case|break|continue|try|catch|finally|throw|class|public|private|protected|readonly|static|true|false|null|undefined|this|super|delete|typeof|instanceof|void|never|unknown|any|string|number|boolean";
const shellKeywords = "npm|node|git|npx|cd|install|run|build|dev";
function tokenize(code, language) {
	const normalized = language.toLowerCase();
	const isShell = normalized === "bash" || normalized === "sh" || normalized === "shell";
	const isHtml = normalized === "html";
	const isCss = normalized === "css";
	const isJson = normalized === "json";
	const isPlain = ![
		"ts",
		"tsx",
		"typescript",
		"javascript",
		"js",
		"json",
		"bash",
		"sh",
		"shell",
		"html",
		"css"
	].includes(normalized);
	const commentPattern = isHtml ? "(?<comment><!--[\\s\\S]*?-->)" : "(?<comment>\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)";
	const keywordPattern = isShell ? shellKeywords : scriptKeywords;
	const source = isPlain ? "" : [
		commentPattern,
		"(?<string>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)",
		`(?<keyword>\\b(?:${keywordPattern})\\b)`,
		"(?<number>\\b(?:0x[\\da-f]+|\\d+(?:\\.\\d+)?)\\b)",
		isHtml || normalized === "tsx" || normalized === "jsx" ? "(?<tag><\\/?[A-Za-z][\\w.:-]*|<>|<\\/>)" : "",
		"(?<attribute>\\b[A-Za-z_$][\\w$-]*(?=\\s*=))",
		"(?<function>\\b[A-Za-z_$][\\w$]*(?=\\s*\\())",
		isJson || isCss ? "(?<property>\\b[A-Za-z_$][\\w$-]*(?=\\s*:))" : "",
		"(?<type>\\b[A-Z][A-Za-z0-9_$]*\\b)"
	].filter(Boolean).join("|");
	if (!source) return [{
		kind: "plain",
		value: code
	}];
	const tokens = [];
	const pattern = new RegExp(source, "gm");
	let cursor = 0;
	const push = (kind, value) => {
		if (!value) return;
		const previous = tokens[tokens.length - 1];
		if (previous?.kind === kind) previous.value += value;
		else tokens.push({
			kind,
			value
		});
	};
	for (const match of code.matchAll(pattern)) {
		const index = match.index ?? 0;
		push("plain", code.slice(cursor, index));
		const kind = Object.keys(match.groups ?? {}).find((name) => match.groups?.[name] !== undefined);
		push(kind ?? "plain", match[0]);
		cursor = index + match[0].length;
	}
	push("plain", code.slice(cursor));
	return tokens;
}
export function CodeBlock({ code, title, language = "tsx" }) {
	const { t } = useDocsI18n();
	const tokens = tokenize(code, language);
	return /* @__PURE__ */ _jsxs("div", {
		className: "not-prose my-6 overflow-hidden rounded-2xl border border-outline bg-[#122d26] shadow-elevation-3",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.035] px-4 py-2.5",
			children: [/* @__PURE__ */ _jsxs("div", {
				className: "flex min-w-0 items-center gap-2.5",
				children: [/* @__PURE__ */ _jsxs("span", {
					className: "flex gap-1.5",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ _jsx("span", { className: "h-2 w-2 rounded-full bg-[#ff7b6b]" }),
						/* @__PURE__ */ _jsx("span", { className: "h-2 w-2 rounded-full bg-[#f4c95d]" }),
						/* @__PURE__ */ _jsx("span", { className: "h-2 w-2 rounded-full bg-[#89c97a]" })
					]
				}), /* @__PURE__ */ _jsx("span", {
					className: "truncate font-mono text-[0.68rem] text-white/70",
					children: title ?? language
				})]
			}), /* @__PURE__ */ _jsx(CopyButton, {
				code,
				labels: {
					copy: t("copy"),
					copied: t("copied"),
					failed: t("copyFailed")
				}
			})]
		}), /* @__PURE__ */ _jsx("pre", {
			className: "code-scroll whitespace-pre overflow-x-auto p-5 font-mono text-[0.78rem] leading-7 text-[#d8e8dd]",
			children: /* @__PURE__ */ _jsx("code", {
				className: `language-${language}`,
				children: tokens.map((token, index) => token.kind === "plain" ? token.value : /* @__PURE__ */ _jsx("span", {
					className: tokenClasses[token.kind],
					children: token.value
				}, index))
			})
		})]
	});
}

//# sourceMappingURL=code-block.js.map
