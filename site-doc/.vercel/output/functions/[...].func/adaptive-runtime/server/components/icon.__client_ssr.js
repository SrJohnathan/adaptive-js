import { ArrowRightIcon, ArrowUpRightIcon, BoltIcon, BookIcon, BoxesIcon, CheckIcon, ChevronDownIcon, CopyIcon, LayersIcon, LayoutPanelLeftIcon, MonitorCogIcon, PackageCheckIcon, RouteIcon, SearchIcon, ServerCogIcon, SignalIcon, SparklesIcon, SquareTerminalIcon, TerminalIcon, XIcon } from "@adaptive-js/extension-lucide-animation-icons";
import { jsx as _jsx, jsxs as _jsxs } from "@adaptive-js/web/jsx-runtime";
const animatedIcons = {
	"arrow-right": ArrowRightIcon,
	"arrow-up-right": ArrowUpRightIcon,
	book: BookIcon,
	check: CheckIcon,
	"chevron-down": ChevronDownIcon,
	code: SquareTerminalIcon,
	copy: CopyIcon,
	database: BoxesIcon,
	layers: LayersIcon,
	menu: LayoutPanelLeftIcon,
	monitor: MonitorCogIcon,
	package: PackageCheckIcon,
	route: RouteIcon,
	search: SearchIcon,
	server: ServerCogIcon,
	signal: SignalIcon,
	sparkles: SparklesIcon,
	terminal: TerminalIcon,
	x: XIcon,
	zap: BoltIcon
};
export function Icon({ name, size = 18, className = "" }) {
	const AnimatedIcon = animatedIcons[name];
	return /* @__PURE__ */ _jsx(AnimatedIcon, {
		size,
		strokeWidth: 1.8,
		className,
		"aria-hidden": "true",
		"aria-label": undefined,
		role: undefined
	});
}
export function Logo({ compact = false }) {
	return /* @__PURE__ */ _jsxs("span", {
		className: "inline-flex items-center gap-2.5",
		children: [/* @__PURE__ */ _jsxs("svg", {
			width: "34",
			height: "34",
			viewBox: "0 0 64 64",
			"aria-hidden": "true",
			className: "shrink-0",
			children: [
				/* @__PURE__ */ _jsx("rect", {
					width: "64",
					height: "64",
					rx: "18",
					fill: "#173f35"
				}),
				/* @__PURE__ */ _jsx("path", {
					d: "M15 45 29 16h6l14 29h-9l-3-7H27l-3 7H15Zm14-14h6l-3-8-3 8Z",
					fill: "#d9f99d"
				}),
				/* @__PURE__ */ _jsx("circle", {
					cx: "47",
					cy: "17",
					r: "5",
					fill: "#d9f99d"
				})
			]
		}), !compact && /* @__PURE__ */ _jsxs("span", {
			className: "flex items-baseline gap-1.5",
			children: [
				/* @__PURE__ */ _jsx("span", {
					className: "text-[1.05rem] font-bold tracking-[-0.04em] text-ink",
					children: "adaptive"
				}),
				/* @__PURE__ */ _jsx("span", {
					className: "text-[1.05rem] font-medium tracking-[-0.04em] text-leaf",
					children: "js"
				}),
				/* @__PURE__ */ _jsx("span", {
					className: "rounded-md border border-outline bg-surface px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted",
					children: "docs"
				})
			]
		})]
	});
}

//# sourceMappingURL=icon.__client_ssr.js.map
