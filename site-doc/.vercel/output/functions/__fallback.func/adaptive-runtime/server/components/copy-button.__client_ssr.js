import { signal } from "@adaptive-js/web";
import { Icon } from "./icon.js";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
export function CopyButton({ code, labels }) {
	const [copied, setCopied] = signal(false);
	const [failed, setFailed] = signal(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			setFailed(false);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			setFailed(true);
			window.setTimeout(() => setFailed(false), 1800);
		}
	}
	return /* @__PURE__ */ _jsxs("button", {
		type: "button",
		onClick: copy,
		className: "inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[0.68rem] font-medium text-white/70 transition hover:border-white/20 hover:bg-white/10 hover:text-white",
		"aria-label": labels.copy,
		children: [() => copied() ? /* @__PURE__ */ _jsx(Icon, {
			name: "check",
			size: 13
		}) : /* @__PURE__ */ _jsx(Icon, {
			name: "copy",
			size: 13
		}), /* @__PURE__ */ _jsx("span", { children: () => copied() ? labels.copied : failed() ? labels.failed : labels.copy })]
	});
}

//# sourceMappingURL=copy-button.__client_ssr.js.map
