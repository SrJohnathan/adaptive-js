/*
 * Copyright (c) 2026 Antonio Johnathan
 * Entry de boundaries - sem VDOM
 */




import { collectSiblingNodesBetween } from "../hydrate/markers.js";
import { reportHydrationError } from "../hydrate/mismatch.js";
import { createElement } from "@adaptive-js/core";
import { mountClientComponent, mountClientComponentBetweenMarkers } from "./mount.js";
import { hydrateExistingComponent, hydrateExistingComponentBetweenMarkers } from "./hydrate.js";
import { findCommentBoundaries } from "./discovery.js";
import { parseClientProps } from "./props-serialization.js";
import { clientBoundaryScopes, mountedClientBoundaries, registeredHydrationModules, resetMountedBoundaries, cleanupDisconnectedClientComponentScopes } from "./registry.js";
import { cleanupClientBoundaryAttributes, cssEscape } from "./cleanup.js";
import {
  CLIENT_BOUNDARY_MODE_CLIENT,
  CLIENT_BOUNDARY_MODE_HYDRATE,
  HYDRATE_SLOT_TAG,
  HYDRATION_BOUNDARY_ID_ATTR
} from "@adaptive-js/shared";
import {cleanupEventsScope, isSSR, runWithEffectScope} from "../../reactive/index.js";

import {cleanupHandlerScope, createHandlerScope, runWithHandlerScope} from "../../front/handler-scope.js";
import {createEventsScope} from "../../reactive/events.js";
import {useRouter} from "../../front/router.js";

export { createBoundaryComponent, isClientComponent } from "./factory.js";
export { describeCollectedOrigin } from "./collect.js";

export function hydrateClientComponents(moduleId: string, exportsMap: Record<string, any>) {
  if (typeof document === "undefined") return;
  registeredHydrationModules.set(moduleId, exportsMap);
  if (!isSSR()) useRouter().init();
  runWhenDomReady(() => hydrateSafely(moduleId, exportsMap));
}

function reportDevtoolsBoundary(detail: Record<string, unknown>) {
  if (typeof window === "undefined" || (window as any).__ADAPTIVE_DEVTOOLS__ !== true) return;
  try { window.dispatchEvent(new CustomEvent("adaptive:devtools", { detail: { type: "boundary:ready", timestamp: Date.now(), route: window.location.pathname + window.location.search, ...detail } })); } catch {}
}

function hydrateSafely(moduleId: string, exportsMap: Record<string, any>) {
  try {
    hydrateClientComponentsNow(moduleId, exportsMap);
  } catch (err) {
    // Uma ilha que lança deixa o HTML do servidor na tela e nada mais: sem isto
    // a falha some no console e a página parece estar funcionando.
    reportHydrationError(err, { moduleId });
  }
}

export function wrapHydratePropsForServer(props: Record<string, any>) {
  if (!("children" in props)) {
    return props;
  }

  const children = Array.isArray(props.children)
      ? props.children
      : props.children == null
          ? []
          : [props.children];

  return {
    ...props,
    children: createElement(HYDRATE_SLOT_TAG, { children })
  };
}

if (!isSSR()) {
  window.addEventListener("adaptive:routechange", () => {
    resetMountedBoundaries();
    runWhenDomReady(() => {
      for (const [moduleId, exportsMap] of registeredHydrationModules.entries()) {
        try { hydrateClientComponentsNow(moduleId, exportsMap); } catch (err) { reportHydrationError(err, { moduleId }); }
      }
    });
  });
}

function runWhenDomReady(cb: () => void) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cb, { once: true });
  else cb();
}

function hydrateClientComponentsNow(moduleId: string, exportsMap: Record<string, any>) {
  cleanupDisconnectedClientComponentScopes();
  const commentBoundaries = findCommentBoundaries(moduleId);
  commentBoundaries.forEach((boundary) => {
    if (mountedClientBoundaries.has(boundary.start)) return;
    const Component = exportsMap[boundary.exportName];
    if (typeof Component !== "function") return;
    const props = boundary.rawProps ? parseClientProps(boundary.rawProps) : {};
    if (boundary.hasChildren) {
      props.children = boundary.mode === "hydrate" ? createElement(HYDRATE_SLOT_TAG, { hydrate: true }) : collectSiblingNodesBetween(boundary.start, boundary.end);
    }
    releaseBoundaryScope(boundary.start);
    const nextScope = createEventsScope(`client:${moduleId}:${boundary.exportName}`);
    const nextHandlerScope = createHandlerScope(`handler:${moduleId}:${boundary.exportName}`);
    mountedClientBoundaries.add(boundary.start);
    // Os marcadores são removidos depois da hidratação, então o container de
    // montagem é o único sinal de conectividade que sobra quando a boundary
    // não renderiza nós.
    const mountParent = boundary.start.parentNode;
    let mountedNodes: Node[] = [];
    mountedNodes = runWithEffectScope(nextScope, () => runWithHandlerScope(nextHandlerScope, () => {
      if (boundary.mode === CLIENT_BOUNDARY_MODE_CLIENT) return mountClientComponentBetweenMarkers(boundary.start, boundary.end, Component, props);
      if (boundary.mode === CLIENT_BOUNDARY_MODE_HYDRATE) return hydrateExistingComponentBetweenMarkers(boundary.start, boundary.end, Component, props, boundary.boundaryId);
      return [];
    }));
    reportDevtoolsBoundary({ moduleId, exportName: boundary.exportName, mode: boundary.mode, boundaryId: boundary.boundaryId });
    registerBoundaryScope({
      key: boundary.start,
      scope: nextScope,
      handlerScope: nextHandlerScope,
      nodes: () => mountedNodes,
      fallbackConnected: () => Boolean(mountParent?.isConnected)
    });
  });

  const nodes = document.querySelectorAll<HTMLElement>(`[data-adaptive-client-module="${cssEscape(moduleId)}"]`);
  nodes.forEach((node) => {
    if (mountedClientBoundaries.has(node)) return;
    const exportName = node.dataset.adaptiveClientExport || "default";
    const mode = node.dataset.adaptiveClientMode || "client";
    const boundaryId = node.getAttribute(HYDRATION_BOUNDARY_ID_ATTR) ?? "";
    const Component = exportsMap[exportName];
    if (typeof Component !== "function") return;
    const rawProps = node.dataset.adaptiveClientProps;
    const props = rawProps ? parseClientProps(rawProps) : {};
    if (node.dataset.adaptiveClientHasChildren === "true") {
      props.children = mode === "hydrate" ? createElement(HYDRATE_SLOT_TAG, { hydrate: true }) : Array.from(node.childNodes);
    }
    releaseBoundaryScope(node);
    mountedClientBoundaries.add(node);
    const nextHandlerScope = createHandlerScope(`handler:${moduleId}:${exportName}`);
    const nextScope = createEventsScope(`client:${moduleId}:${exportName}`);
    const mountedNodes = runWithEffectScope(nextScope, () => runWithHandlerScope(nextHandlerScope, () => {
      if (mode === CLIENT_BOUNDARY_MODE_CLIENT) return mountClientComponent(node, Component, props);
      if (mode === CLIENT_BOUNDARY_MODE_HYDRATE) return hydrateExistingComponent(node, Component, props, boundaryId);
      return [];
    }));
    reportDevtoolsBoundary({ moduleId, exportName, mode, boundaryId, boundaryIdSource: "element" });
    registerBoundaryScope({
      key: node,
      scope: nextScope,
      handlerScope: nextHandlerScope,
      nodes: () => mountedNodes,
      fallbackConnected: () => node.isConnected
    });
    cleanupClientBoundaryAttributes(node);
  });
}

function registerBoundaryScope(config: {
  key: Node;
  scope: ReturnType<typeof createEventsScope>;
  handlerScope: ReturnType<typeof createHandlerScope>;
  nodes: () => Node[];
  fallbackConnected: () => boolean;
}) {
  clientBoundaryScopes.set(config.key, {
    scope: config.scope,
    handlerScope: config.handlerScope,
    nodes: config.nodes,
    isConnected: () => {
      const mounted = config.nodes();
      // Boundary que não renderiza nós: os marcadores já saíram do DOM, então
      // quem responde pela conectividade é o container onde ela foi montada.
      return mounted.length > 0
          ? mounted.some((node) => node.isConnected)
          : config.fallbackConnected();
    }
  });
}

function releaseBoundaryScope(key: Node) {
  const record = clientBoundaryScopes.get(key);
  if (!record) return;

  cleanupEventsScope(record.scope);
  cleanupHandlerScope(record.handlerScope);
  clientBoundaryScopes.delete(key);
}

/**
 * Descarta o estado de runtime das boundaries contidas em `container` (ou nele
 * mesmo), sem tocar no DOM. Devolve quantas boundaries foram descartadas.
 *
 * O runtime não tem como saber que um nó saiu do DOM por fora do ciclo de
 * desmontagem. Se você esvaziar ou remover um container na mão, chame esta
 * função antes: sem isso os handlers e efeitos das boundaries antigas continuam
 * registrados e recebem broadcast até a próxima hidratação.
 *
 * ```ts
 * const root = document.querySelector("#modal");
 * disposeBoundary(root);
 * root.innerHTML = "";
 * ```
 */
export function disposeBoundary(container: Node): number {
  let disposed = 0;

  for (const [node, record] of clientBoundaryScopes.entries()) {
    if (!isBoundaryWithin(container, node, record.nodes())) continue;

    mountedClientBoundaries.delete(node);
    releaseBoundaryScope(node);
    disposed += 1;
  }

  return disposed;
}

function isBoundaryWithin(container: Node, node: Node, mountedNodes: Node[]): boolean {
  if (node === container) return true;
  if (containsNode(container, node)) return true;

  // O marcador usado como chave some do DOM depois da hidratação, então a
  // contenção precisa olhar para os nós que a boundary realmente montou.
  return mountedNodes.some((mounted) => mounted === container || containsNode(container, mounted));
}

function containsNode(container: Node, node: Node): boolean {
  const contains = (container as unknown as ParentNode).contains;
  return typeof contains === "function" ? contains.call(container, node) : false;
}
