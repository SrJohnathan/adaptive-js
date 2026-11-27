/**
 * Browser-side event collector for AdaptiveJS development diagnostics.
 * The runtime remains uninstrumented until this package is started.
 */
export type AdaptiveDevtoolsEvent = {
  type: string;
  timestamp?: number;
  [key: string]: unknown;
};

export type AdaptiveDevtoolsOptions = {
  maxEvents?: number;
  onEvent?: (event: AdaptiveDevtoolsEvent) => void;
};

export type AdaptiveDevtoolsConnection = ReturnType<typeof connectAdaptiveDevtools>;

const EVENT_NAME = "adaptive:devtools";
const MISMATCH_EVENT = "adaptive:hydration-mismatch";
const ERROR_EVENT = "adaptive:hydration-error";
let activeConnections = 0;

export function connectAdaptiveDevtools(options: AdaptiveDevtoolsOptions = {}) {
  if (typeof window === "undefined") return { getEvents: () => [], subscribe: () => () => {}, disconnect: () => {} };
  const maxEvents = Math.max(1, options.maxEvents ?? 500);
  const history: AdaptiveDevtoolsEvent[] = [];
  const subscribers = new Set<(event: AdaptiveDevtoolsEvent) => void>();
  let closed = false;
  activeConnections++;
  (window as any).__ADAPTIVE_DEVTOOLS__ = true;

  const publish = (event: AdaptiveDevtoolsEvent) => {
    if (closed) return;
    const normalized = { timestamp: Date.now(), ...event };
    history.push(normalized);
    if (history.length > maxEvents) history.splice(0, history.length - maxEvents);
    try { options.onEvent?.(normalized); } catch {}
    for (const subscriber of subscribers) { try { subscriber(normalized); } catch {} }
  };
  const fromRuntime = (event: Event) => {
    const detail = (event as CustomEvent).detail;
    if (detail && typeof detail === "object") publish(detail);
  };
  const fromHydration = (type: string) => (event: Event) => {
    const detail = (event as CustomEvent).detail;
    publish({ type, ...(detail && typeof detail === "object" ? detail : { detail }) });
  };
  const onMismatch = fromHydration("hydration:mismatch");
  const onError = fromHydration("hydration:error");
  window.addEventListener(EVENT_NAME, fromRuntime);
  window.addEventListener(MISMATCH_EVENT, onMismatch);
  window.addEventListener(ERROR_EVENT, onError);

  return {
    getEvents: () => history.slice(),
    subscribe(listener: (event: AdaptiveDevtoolsEvent) => void) {
      subscribers.add(listener);
      return () => subscribers.delete(listener);
    },
    disconnect() {
      if (closed) return;
      closed = true;
      window.removeEventListener(EVENT_NAME, fromRuntime);
      window.removeEventListener(MISMATCH_EVENT, onMismatch);
      window.removeEventListener(ERROR_EVENT, onError);
      subscribers.clear();
      activeConnections = Math.max(0, activeConnections - 1);
      if (activeConnections === 0 && (window as any).__ADAPTIVE_DEVTOOLS__ === true) delete (window as any).__ADAPTIVE_DEVTOOLS__;
    }
  };
}

/** Opens a small in-page inspector for hydration and client boundary events. */
export function openAdaptiveDevtools(options: AdaptiveDevtoolsOptions = {}) {
  if (typeof document === "undefined" || !document.body) return { disconnect() {} };
  const connection = connectAdaptiveDevtools(options);
  const host = document.createElement("div");
  host.setAttribute("data-adaptive-devtools", "");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; position: fixed; z-index: 2147483647; right: 16px; bottom: 16px; color: #e8edf5; font: 13px/1.45 system-ui, sans-serif; }
    * { box-sizing: border-box; }
    section { width: min(560px, calc(100vw - 32px)); max-height: min(70vh, 620px); display: flex; flex-direction: column; overflow: hidden; background: #111827; border: 1px solid #475569; border-radius: 10px; box-shadow: 0 12px 40px #0008; }
    header, footer { display: flex; align-items: center; gap: 8px; padding: 10px 12px; background: #1e293b; }
    header strong { flex: 1; font-size: 14px; }
    button { color: inherit; background: #334155; border: 0; border-radius: 5px; padding: 5px 9px; cursor: pointer; }
    button[aria-pressed="true"] { background: #2563eb; }
    nav { display: flex; gap: 6px; padding: 8px 12px; border-bottom: 1px solid #334155; }
    #events { overflow: auto; padding: 4px 12px 12px; }
    article { padding: 9px 0; border-bottom: 1px solid #334155; }
    article strong { color: #93c5fd; }
    article.error strong, article.mismatch strong { color: #fca5a5; }
    pre { margin: 5px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; color: #cbd5e1; font: 11px/1.4 ui-monospace, monospace; }
    small { color: #94a3b8; }
    #empty { padding: 18px 0; color: #94a3b8; }
  `;
  const section = document.createElement("section");
  section.setAttribute("aria-label", "AdaptiveJS DevTools");
  const header = document.createElement("header");
  const title = document.createElement("strong");
  title.textContent = "AdaptiveJS DevTools";
  const count = document.createElement("small");
  const clear = document.createElement("button");
  clear.textContent = "Limpar";
  const close = document.createElement("button");
  close.textContent = "Fechar";
  header.append(title, count, clear, close);
  const nav = document.createElement("nav");
  const list = document.createElement("div");
  list.id = "events";
  section.append(header, nav, list);
  shadow.append(style, section);
  document.body.append(host);

  let filter = "all";
  const filters = [
    ["all", "Tudo"], ["boundary", "Boundaries"], ["hydration:mismatch", "Mismatches"], ["hydration:error", "Erros"]
  ];
  const filterButtons = new Map<string, HTMLButtonElement>();
  for (const [key, label] of filters) {
    const button = document.createElement("button");
    button.textContent = label;
    button.setAttribute("aria-pressed", String(key === filter));
    button.addEventListener("click", () => { filter = key; render(); });
    filterButtons.set(key, button);
    nav.append(button);
  }
  const events = connection.getEvents();
  const render = () => {
    for (const [key, button] of filterButtons) button.setAttribute("aria-pressed", String(key === filter));
    const shown = events.filter((event) => filter === "all" || (filter === "boundary" ? String(event.type).startsWith("boundary:") : event.type === filter));
    count.textContent = `${events.length} eventos`;
    list.replaceChildren();
    if (!shown.length) {
      const empty = document.createElement("div");
      empty.id = "empty";
      empty.textContent = "Nenhum evento nesta categoria. Os eventos novos aparecerão aqui.";
      list.append(empty);
      return;
    }
    for (const event of shown.slice().reverse()) {
      const row = document.createElement("article");
      if (event.type === "hydration:error") row.className = "error";
      else if (event.type === "hydration:mismatch") row.className = "mismatch";
      const label = document.createElement("strong");
      label.textContent = event.type;
      const timestamp = document.createElement("small");
      timestamp.textContent = ` · ${new Date(event.timestamp ?? Date.now()).toLocaleTimeString()}`;
      const detail = document.createElement("pre");
      const { type: _type, timestamp: _timestamp, ...rest } = event;
      detail.textContent = JSON.stringify(rest, null, 2);
      row.append(label, timestamp, detail);
      list.append(row);
    }
  };
  const unsubscribe = connection.subscribe((event) => { events.push(event); render(); });
  clear.addEventListener("click", () => { events.length = 0; render(); });
  close.addEventListener("click", () => api.disconnect());
  render();

  const api = {
    getEvents: connection.getEvents,
    disconnect() {
      unsubscribe();
      connection.disconnect();
      host.remove();
    }
  };
  return api;
}
