/*
 * Copyright (c) 2026 Antonio Johnathan
 * Índice de hidratação - uma passada por boundary, sem VDOM
 *
 * Antes cada instrução fazia o próprio walk da subárvore (elements.ts e
 * reactive-markers.ts). Numa ilha com N nós e I instruções isso custa O(I x N):
 * uma lista de 1000 linhas com um handler por linha passava de 500 mil visitas.
 *
 * Aqui o walk acontece uma vez e alimenta todos os lookups daquela boundary,
 * caindo para O(N + I). O índice é preguiçoso: boundary que só tem effects não
 * paga nada, e nada é compartilhado entre boundaries (o DOM remonta).
 */

import { CLIENT_BOUNDARY_END, CLIENT_BOUNDARY_START_PREFIX } from "@adaptive-js/shared";
import { HYDRATION_ATTR } from "./constants.js";
import { findMatchingMarkerEnd, isClientBoundaryStartComment } from "./markers.js";

export type MarkerPair = { start: Comment | null; end: Comment | null };

export type HydrationIndex = {
  /** Elemento com `data-aid` igual a `id` (o primeiro na ordem do documento). */
  element(id: string): Element | null;
  /** Par de comentários reativos pelos textos dos marcadores. */
  markerPair(startMarker: string, endMarker: string): MarkerPair;
};

type Bucket = {
  elements: Map<string, Element>;
  comments: Map<string, Comment>;
};

function createLazyIndex(build: () => Bucket): HydrationIndex {
  let bucket: Bucket | null = null;

  const ensure = () => (bucket ??= build());

  return {
    element(id) {
      return ensure().elements.get(id) ?? null;
    },
    markerPair(startMarker, endMarker) {
      const comments = ensure().comments;
      return {
        start: comments.get(startMarker) ?? null,
        end: comments.get(endMarker) ?? null,
      };
    },
  };
}

/**
 * Índice da subárvore de `root`. O próprio root participa: `findHydrationElement`
 * aceita o root como alvo, e um root que é ilha aninhada continua sendo
 * percorrido (só os descendentes com `data-adaptive-client-module` são pulados).
 */
export function createHydrationIndex(root: ParentNode): HydrationIndex {
  return createLazyIndex(() => {
    const bucket: Bucket = { elements: new Map(), comments: new Map() };

    if (root instanceof Element) {
      const id = root.getAttribute(HYDRATION_ATTR);
      if (id !== null) bucket.elements.set(id, root);
    }

    walkChildren(root, bucket);
    return bucket;
  });
}

/** Índice do range entre dois marcadores de boundary. */
export function createHydrationIndexBetweenMarkers(start: Comment, end: Comment): HydrationIndex {
  return createLazyIndex(() => {
    const bucket: Bucket = { elements: new Map(), comments: new Map() };
    const parent = start.parentNode;

    let current: Node | null = start.nextSibling;
    while (current && current !== end) {
      if (isClientBoundaryStartComment(current)) {
        const boundaryEnd = parent
          ? findMatchingMarkerEnd(parent as Node, current, CLIENT_BOUNDARY_START_PREFIX, CLIENT_BOUNDARY_END)
          : null;
        current = boundaryEnd ? boundaryEnd.nextSibling : end;
        continue;
      }

      record(current, bucket);

      if (current.nodeType === Node.ELEMENT_NODE && !isNestedIsland(current)) {
        walkChildren(current as Element, bucket);
      }

      current = current.nextSibling;
    }

    return bucket;
  });
}

function walkChildren(node: ParentNode, bucket: Bucket): void {
  let current = node.firstChild;

  while (current) {
    if (isClientBoundaryStartComment(current)) {
      // Ilha aninhada: o range inteiro pertence ao boundary dela.
      const boundaryEnd = findMatchingMarkerEnd(
        node as Node,
        current as Comment,
        CLIENT_BOUNDARY_START_PREFIX,
        CLIENT_BOUNDARY_END,
      );
      current = boundaryEnd ? boundaryEnd.nextSibling : current.nextSibling;
      continue;
    }

    record(current, bucket);

    if (current.nodeType === Node.ELEMENT_NODE && !isNestedIsland(current)) {
      walkChildren(current as Element, bucket);
    }

    current = current.nextSibling;
  }
}

function record(node: Node, bucket: Bucket): void {
  if (node.nodeType === Node.COMMENT_NODE) {
    const data = (node as Comment).data;
    if (!bucket.comments.has(data)) bucket.comments.set(data, node as Comment);
    return;
  }

  if (node.nodeType === Node.ELEMENT_NODE) {
    const id = (node as Element).getAttribute(HYDRATION_ATTR);
    if (id !== null && !bucket.elements.has(id)) bucket.elements.set(id, node as Element);
  }
}

function isNestedIsland(node: Node): boolean {
  return (node as Element).hasAttribute("data-adaptive-client-module");
}
