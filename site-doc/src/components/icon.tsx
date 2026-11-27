"hydrate";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoltIcon,
  BookIcon,
  BoxesIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  LayersIcon,
  LayoutPanelLeftIcon,
  MonitorCogIcon,
  PackageCheckIcon,
  RouteIcon,
  SearchIcon,
  ServerCogIcon,
  SignalIcon,
  SparklesIcon,
  SquareTerminalIcon,
  TerminalIcon,
  XIcon,
} from "@adaptive-js/extension-lucide-animation-icons";

export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "book"
  | "check"
  | "chevron-down"
  | "code"
  | "copy"
  | "database"
  | "layers"
  | "menu"
  | "monitor"
  | "package"
  | "route"
  | "search"
  | "server"
  | "signal"
  | "sparkles"
  | "terminal"
  | "x"
  | "zap";

const animatedIcons: Record<IconName, typeof ArrowRightIcon> = {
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
  zap: BoltIcon,
};

export function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  const AnimatedIcon = animatedIcons[name];

  return (
    <AnimatedIcon
      size={size}
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
      aria-label={undefined}
      role={undefined}
    />
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
        <rect width="64" height="64" rx="18" fill="#173f35" />
        <path d="M15 45 29 16h6l14 29h-9l-3-7H27l-3 7H15Zm14-14h6l-3-8-3 8Z" fill="#d9f99d" />
        <circle cx="47" cy="17" r="5" fill="#d9f99d" />
      </svg>
      {!compact && (
        <span className="flex items-baseline gap-1.5">
          <span className="text-[1.05rem] font-bold tracking-[-0.04em] text-ink">adaptive</span>
          <span className="text-[1.05rem] font-medium tracking-[-0.04em] text-leaf">js</span>
          <span className="rounded-md border border-outline bg-surface px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted">docs</span>
        </span>
      )}
    </span>
  );
}
