/*
 * Copyright (c) 2026 Antonio Johnathan
 * Mount client-only - sem VDOM, usa renderToDOM direto
 */
import { createElement } from "@adaptive-js/core";
import { renderToDOM } from "../hydrate/render-to-dom.js";

export function mountClientComponent(root: HTMLElement, Component: (props?: Record<string, any>) => any, props: Record<string, any>): Node[] {
  root.replaceChildren(renderToDOM(createElement(Component, props)));
  return Array.from(root.childNodes);
}

export function mountClientComponentBetweenMarkers(start: Comment, end: Comment, Component: (props?: Record<string, any>) => any, props: Record<string, any>): Node[] {
  const parent = start.parentNode;
  if (!parent) return [];
  // Render first: if the component throws, keep the SSR fallback and its markers
  // intact so the failure is recoverable and can still be diagnosed.
  const rendered = renderToDOM(createElement(Component, props));
  const mounted = rendered.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? Array.from(rendered.childNodes) : [rendered];
  // remove conteúdo SSR entre markers (client-only não preserva)
  let cur = start.nextSibling;
  while (cur && cur !== end) {
    const next = cur.nextSibling;
    parent.removeChild(cur);
    cur = next;
  }
  parent.insertBefore(rendered, end);
  start.remove();
  end.remove();
  return mounted;
}
