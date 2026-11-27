/*
 * Painel de erro de hydration - desenvolvimento only.
 *
 * O runtime (@adaptive-js/web) dispara dois CustomEvents quando algo dá errado
 * depois que o HTML do servidor já chegou na tela:
 *
 *   adaptive:hydration-error     ilha lançou
 *   adaptive:hydration-mismatch  o DOM do servidor não bateu com o esperado
 *
 * Sem isto o erro só existia no console, e como a ilha morre mantendo o HTML do
 * servidor, a página continuava com cara de estar funcionando.
 *
 * O painel é um badge compacto que abre sob demanda. Não recarrega a página, não
 * bloqueia interação e some com o reload do live reload.
 */

export type DevtoolsBuildError = {
  message: string;
  sourcePath?: string;
  details?: string[];
  at?: number;
};

type DevtoolsLanguage = "en" | "ptbr";

const MESSAGES: Record<DevtoolsLanguage, Record<string, string>> = {
  en: {
    clear: "clear",
    empty: "no events for this route",
    runtimeError: "runtime error",
    codeError: "code error",
    activeIsland: "active island",
    mismatch: "mismatch",
    errorOne: "error",
    errorMany: "errors",
    mismatchOne: "mismatch",
    mismatchMany: "mismatches",
    islandOne: "active island",
    islandMany: "active islands",
    ok: "ok",
    helpTitle: "What is an active island?",
    helpClose: "Close explanation",
    helpDescription: "An island is a component boundary that becomes interactive in the browser, separate from the rest of the page.",
    helpHydrate: "The HTML was rendered on the server; Adaptive connects state, reactivity, and events.",
    helpClient: "The component is created in the browser.",
    helpId: "ID",
    helpIdSentence: "identifies this boundary in diagnostics.",
    hydrated: "Hydrated: ",
    mounted: "Mounted: ",
    file: "file: ",
    expected: "expected: ",
    found: "\nfound: ",
    uncaught: "uncaught",
    unknownError: "unknown error"
  },
  ptbr: {
    clear: "limpar",
    empty: "sem eventos para esta rota",
    runtimeError: "erro em runtime",
    codeError: "erro de código",
    activeIsland: "ilha ativa",
    mismatch: "mismatch",
    errorOne: "erro",
    errorMany: "erros",
    mismatchOne: "mismatch",
    mismatchMany: "mismatches",
    islandOne: "ilha ativa",
    islandMany: "ilhas ativas",
    ok: "ok",
    helpTitle: "O que é uma ilha ativa?",
    helpClose: "Fechar explicação",
    helpDescription: "Uma ilha é um limite de componente que recebe interatividade no navegador, separado do restante da página.",
    helpHydrate: "O HTML já veio do servidor; o Adaptive conecta estado, reatividade e eventos.",
    helpClient: "O componente é criado no navegador.",
    helpId: "ID",
    helpIdSentence: "identifica este limite nos diagnósticos.",
    hydrated: "Hidratada: ",
    mounted: "Montada: ",
    file: "arquivo: ",
    expected: "esperado: ",
    found: "\nencontrado: ",
    uncaught: "uncaught",
    unknownError: "erro não identificado"
  }
};

export function createDevHydrationPanelScript(
  initialError?: DevtoolsBuildError | null,
  requestedLanguage = "ptbr",
): string {
    const language: DevtoolsLanguage = requestedLanguage.trim().toLowerCase() === "ptbr" ? "ptbr" : "en";
    const messages = JSON.stringify(MESSAGES[language]).replace(/</g, "\\u003c");
    const initialErrorJson = JSON.stringify(initialError ?? null).replace(/</g, "\\u003c");
    return `<script data-adaptive-hydration-panel>
(() => {
  window.__ADAPTIVE_DEVTOOLS__ = true;
  const INITIAL_ERROR = ${initialErrorJson};
  const TEXT = ${messages};
  const MAX_ITEMS = 25;
  const items = [];
  let open = false;
  let el = null;
  let list = null;
  let panel = null;
  let activeRouteKey = window.location.pathname + window.location.search;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureDom() {
    if (el) return;

    const style = document.createElement("style");
    // setAttribute exige dois argumentos; com um só lança e o painel não sobe.
    style.setAttribute("data-adaptive-hydration-panel", "");
    style.textContent =
      "[data-adaptive-hydration-badge]{position:fixed;right:16px;bottom:16px;z-index:2147483000;" +
      "font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;display:flex;align-items:center;gap:8px;" +
      "padding:8px 12px;border-radius:8px;cursor:pointer;color:#fff;background:#b42318;" +
      "box-shadow:0 8px 24px rgba(0,0,0,.28);border:1px solid #7a1a12;user-select:none}" +
      "[data-adaptive-hydration-badge][data-open='true']{background:#7a1a12}" +
      "[data-adaptive-hydration-badge]:hover{filter:brightness(1.08)}" +
      "[data-adaptive-hydration-badge] b{font-weight:600}" +
      "[data-adaptive-hydration-badge] span{opacity:.85;font-weight:400}" +
      "[data-adaptive-hydration-panel]{position:fixed;right:16px;bottom:56px;z-index:2147483000;" +
      "width:min(520px,calc(100vw - 32px));max-height:min(60vh,520px);overflow:auto;" +
      "font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:#f5f5f5;background:#17171a;" +
      "border:1px solid #3a3a40;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.4)}" +
      "[data-adaptive-hydration-panel] header{display:flex;align-items:center;gap:8px;" +
      "padding:10px 12px;border-bottom:1px solid #2c2c31;position:sticky;top:0;background:#17171a}" +
      "[data-adaptive-hydration-panel] header strong{font-size:12px;letter-spacing:.02em}" +
      "[data-adaptive-hydration-route]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8b8b96;font-size:10px;max-width:46%}" +
      "[data-adaptive-hydration-panel] header button{margin-left:auto;background:#2c2c31;color:#f5f5f5;" +
      "border:1px solid #45454d;border-radius:6px;padding:4px 8px;font:inherit;cursor:pointer}" +
      "[data-adaptive-hydration-panel] header button:hover{background:#3a3a42}" +
      "[data-adaptive-hydration-item]{padding:10px 12px;border-bottom:1px solid #24242a}" +
      "[data-adaptive-hydration-item]:last-child{border-bottom:0}" +
      "[data-adaptive-hydration-kind]{display:inline-block;font-size:10px;letter-spacing:.06em;" +
      "text-transform:uppercase;padding:2px 6px;border-radius:4px;margin-bottom:6px}" +
      "[data-adaptive-hydration-kind='error']{background:#3d1414;color:#ff9d94}" +
      "[data-adaptive-hydration-kind='build-error']{background:#3d1414;color:#ff9d94}" +
      "[data-adaptive-hydration-kind='mismatch']{background:#3a2f10;color:#f2c66b}" +
      "[data-adaptive-hydration-kind='boundary']{background:#102c3a;color:#8dd7f5}" +
      "[data-adaptive-hydration-item] p{margin:0 0 6px;white-space:pre-wrap;word-break:break-word}" +
      "[data-adaptive-island-trigger]{display:inline-block;font:inherit;font-size:10px;letter-spacing:.06em;text-transform:uppercase;" +
      "padding:2px 6px;border:0;border-radius:4px;margin-bottom:6px;background:#102c3a;color:#8dd7f5;cursor:pointer}" +
      "[data-adaptive-island-trigger]:hover{background:#19465b}" +
      "[data-adaptive-island-help]{position:fixed;right:28px;bottom:106px;z-index:2147483001;width:min(310px,calc(100vw - 32px));" +
      "max-height:min(48vh,360px);overflow:auto;padding:14px 15px;background:#202027;border:1px solid #555560;" +
      "border-radius:8px;box-shadow:0 10px 30px #0009;color:#f5f5f5}" +
      "[data-adaptive-island-help][hidden]{display:none}" +
      "[data-adaptive-island-help] strong{display:block;margin:0 24px 8px 0;font-size:12px}" +
      "[data-adaptive-island-help] p{margin:7px 0;color:#d0d0d7;font:12px/1.55 system-ui,sans-serif}" +
      "[data-adaptive-island-help] code{color:#9edcf7;font:11px ui-monospace,monospace}" +
      "[data-adaptive-island-help] [data-help-close]{position:absolute;right:8px;top:8px;background:#34343d;color:#f5f5f5;" +
      "border:0;border-radius:4px;padding:3px 7px;cursor:pointer}" +
      "[data-adaptive-hydration-item] code{color:#a9b1d6}" +
      "[data-adaptive-hydration-item] pre{margin:0;white-space:pre-wrap;word-break:break-word;" +
      "color:#8b8b96;font-size:11px}" +
      "[data-adaptive-hydration-empty]{padding:14px 12px;color:#8b8b96}";

    const badge = document.createElement("div");
    badge.setAttribute("data-adaptive-hydration-badge", "");
    badge.setAttribute("role", "button");
    badge.setAttribute("tabindex", "0");

    const box = document.createElement("div");
    box.setAttribute("data-adaptive-hydration-panel", "");
    box.setAttribute("hidden", "");
    box.innerHTML =
      "<header><strong>Adaptive DevTools</strong><span data-adaptive-hydration-route></span>" +
      "<button type=\\"button\\" data-adaptive-hydration-clear>" + TEXT.clear + "</button></header>" +
      "<div data-adaptive-hydration-list></div>" +
      "<div data-adaptive-island-help role=\\\"dialog\\\" aria-labelledby=\\\"adaptive-island-help-title\\\" hidden>" +
      "<button type=\\\"button\\\" data-help-close aria-label=\\\"" + TEXT.helpClose + "\\\">×</button>" +
      "<strong id=\\\"adaptive-island-help-title\\\">" + TEXT.helpTitle + "</strong>" +
      "<p>" + TEXT.helpDescription + "</p>" +
      "<p><code>hydrate</code>: " + TEXT.helpHydrate + "</p>" +
      "<p><code>client</code>: " + TEXT.helpClient + "</p>" +
      "<p>" + TEXT.helpId + " <code>b0</code> " + TEXT.helpIdSentence + "</p></div>";

    (document.head || document.documentElement).appendChild(style);
    document.body.appendChild(badge);
    document.body.appendChild(box);

    el = badge;
    panel = box;
    list = box.querySelector("[data-adaptive-hydration-list]");
    updateRouteLabel();

    const toggle = () => {
      open = !open;
      panel.hidden = !open;
      badge.setAttribute("data-open", open ? "true" : "false");
    };
    badge.addEventListener("click", toggle);
    badge.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); }
    });
    box.querySelector("[data-adaptive-hydration-clear]").addEventListener("click", () => {
      items.length = 0;
      open = false;
      render();
    });
    box.addEventListener("click", (ev) => {
      const target = ev.target;
      const trigger = target.closest && target.closest("[data-adaptive-island-trigger]");
      const help = box.querySelector("[data-adaptive-island-help]");
      if (trigger) {
        help.hidden = !help.hidden;
        trigger.setAttribute("aria-expanded", help.hidden ? "false" : "true");
        return;
      }
      if (target.closest && target.closest("[data-help-close]")) {
        help.hidden = true;
        box.querySelectorAll("[data-adaptive-island-trigger]").forEach((button) => button.setAttribute("aria-expanded", "false"));
      }
    });
    box.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      const help = box.querySelector("[data-adaptive-island-help]");
      help.hidden = true;
      box.querySelectorAll("[data-adaptive-island-trigger]").forEach((button) => button.setAttribute("aria-expanded", "false"));
    });
  }

  function kindLabel(kind) {
    if (kind === "error") return TEXT.runtimeError;
    if (kind === "build-error") return TEXT.codeError;
    if (kind === "boundary") return TEXT.activeIsland;
    return TEXT.mismatch;
  }

  function addItem(kind, detail) {
    ensureDom();
    const boundaryKey = kind === "boundary"
      ? [detail && detail.route || activeRouteKey, detail && detail.moduleId, detail && detail.exportName, detail && detail.boundaryId].join("|")
      : null;
    if (boundaryKey) {
      const existing = items.find((item) => item.kind === "boundary" && item.boundaryKey === boundaryKey);
      if (existing) {
        existing.lastSeen = Date.now();
        render();
        return;
      }
    }
    if (items.length >= MAX_ITEMS) return;
    items.unshift({
      kind: kind,
      boundaryKey: boundaryKey,
      mode: detail && detail.mode,
      route: detail && detail.route,
      path: (detail && detail.path) || "",
      message: (detail && detail.message) || (kind === "boundary"
        ? (detail && detail.moduleId ? detail.moduleId + (detail.exportName ? "." + detail.exportName : "") : "Componente")
        : ""),
      expected: detail && detail.expected,
      found: detail && detail.found,
      snippet: detail && detail.htmlSnippet,
      stack: detail && detail.stack,
      boundaryId: detail && detail.boundaryId,
      sourcePath: detail && detail.sourcePath,
      details: detail && detail.details
    });
    open = true;
    render();
  }

  function render() {
    if (!el) return;
    panel.hidden = !open;

    const errors = items.filter((i) => i.kind === "error" || i.kind === "build-error").length;
    const mismatches = items.filter((i) => i.kind === "mismatch").length;
    const parts = [];
    if (errors) parts.push(errors + " " + (errors === 1 ? TEXT.errorOne : TEXT.errorMany));
    if (mismatches) parts.push(mismatches + " " + (mismatches === 1 ? TEXT.mismatchOne : TEXT.mismatchMany));
    const boundaries = items.filter((i) => i.kind === "boundary").length;
    if (boundaries) parts.push(boundaries + " " + (boundaries === 1 ? TEXT.islandOne : TEXT.islandMany));

    el.innerHTML = "<b>Adaptive DevTools</b><span>" + escapeHtml(parts.join(" · ") || TEXT.ok) + "</span>";
    el.setAttribute("data-open", open && items.length ? "true" : "false");

    if (!items.length) {
      list.innerHTML = "<div data-adaptive-hydration-empty>" + TEXT.empty + "</div>";
      return;
    }

    list.innerHTML = items.map((item) => {
      const rows = [];
      if (item.path) rows.push("<code>" + escapeHtml(item.path) + "</code>");
      rows.push("<p>" + escapeHtml(item.kind === "boundary"
        ? (item.mode === "hydrate" ? TEXT.hydrated : TEXT.mounted) + item.message
        : item.message) + "</p>");
      if (item.sourcePath) rows.push("<pre>" + TEXT.file + escapeHtml(item.sourcePath) + "</pre>");
      for (const detail of item.details || []) rows.push("<pre>" + escapeHtml(detail) + "</pre>");
      if (item.boundaryId) rows.push("<pre>boundary: " + escapeHtml(item.boundaryId) + "</pre>");
      if (item.expected !== undefined || item.found !== undefined) {
        rows.push(
          "<pre>" + TEXT.expected + escapeHtml(item.expected) +
          TEXT.found + escapeHtml(item.found) + "</pre>"
        );
      }
      if (item.snippet) rows.push("<pre>" + escapeHtml(item.snippet) + "</pre>");
      if (item.kind === "error" && item.stack) {
        rows.push("<pre>" + escapeHtml(String(item.stack).split("\\n").slice(0, 8).join("\\n")) + "</pre>");
      }
      const kindTag = item.kind === "boundary"
        ? "<button type=\\\"button\\\" data-adaptive-island-trigger aria-expanded=\\\"false\\\" aria-haspopup=\\\"dialog\\\">" + kindLabel(item.kind) + " ⓘ</button>"
        : "<span data-adaptive-hydration-kind=\\\"" + item.kind + "\\\">" + kindLabel(item.kind) + "</span>";
      return "<div data-adaptive-hydration-item>" +
        kindTag +
        rows.join("") +
        "</div>";
    }).join("");
  }

  function updateRouteLabel(detail) {
    const pathname = detail && detail.pathname || window.location.pathname;
    const search = detail && detail.search !== undefined ? detail.search : window.location.search;
    const hash = detail && detail.hash !== undefined ? detail.hash : window.location.hash;
    const nextRouteKey = pathname + search;
    if (nextRouteKey !== activeRouteKey) {
      activeRouteKey = nextRouteKey;
      // Boundary rows describe the currently mounted page. Keep errors and
      // mismatches as history, but do not show old page boundaries as active.
      for (let i = items.length - 1; i >= 0; i--) {
        if (items[i].kind === "boundary") items.splice(i, 1);
      }
      render();
    }
    const routeNode = panel && panel.querySelector("[data-adaptive-hydration-route]");
    if (routeNode) routeNode.textContent = pathname + search + hash;
  }

  window.addEventListener("adaptive:hydration-error", (ev) => addItem("error", ev.detail));
  window.addEventListener("adaptive:hydration-mismatch", (ev) => addItem("mismatch", ev.detail));
  window.addEventListener("adaptive:devtools", (ev) => {
    if (ev.detail && ev.detail.type === "boundary:ready") addItem("boundary", ev.detail);
  });
  window.addEventListener("adaptive:routechange", (ev) => updateRouteLabel(ev.detail));

  // Erro que escapou do try/catch do runtime: entra no painel também.
  window.addEventListener("error", (ev) => {
    // Falha de recurso (favicon 404, imagem quebrada) também dispara "error",
    // mas sem message e sem Error. Sem este filtro o painel acende por causa de
    // qualquer 404 da página.
    if (!ev || (!ev.message && !ev.error)) return;
    const error = ev.error;
    addItem("error", {
      path: TEXT.uncaught,
      message: ev.message ? ev.message : TEXT.unknownError,
      stack: error && error.stack ? error.stack : undefined
    });
  });
  window.addEventListener("unhandledrejection", (ev) => {
    const reason = ev && ev.reason;
    addItem("error", {
      path: "unhandledrejection",
      message: reason && reason.message ? reason.message : String(reason),
      stack: reason && reason.stack ? reason.stack : undefined
    });
  });
  const startPanel = () => {
    // The panel is lazy: nothing is added to the page until there is a real
    // error, mismatch, or active boundary to report.
    if (INITIAL_ERROR) addItem("build-error", INITIAL_ERROR);
  };
  if (document.body) startPanel();
  else document.addEventListener("DOMContentLoaded", startPanel, { once: true });
})();
</script>`;
}
