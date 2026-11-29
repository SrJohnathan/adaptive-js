/*
 * Copyright (c) 2026 Antonio Johnathan
 * Registro global - sem VDOM
 */


import {cleanupEventsScope, createEventsScope} from "../../reactive/events.js";
import {cleanupHandlerScope, createHandlerScope} from "../../front/handler-scope.js";

export const clientBoundaryScopes = new Map<Node, {
  scope: ReturnType<typeof createEventsScope>;
  handlerScope: ReturnType<typeof createHandlerScope>;
  // Nós que a boundary montou. O marcador usado como chave some do DOM depois
  // da hidratação, então a contenção não pode depender só dele.
  nodes: () => Node[];
  isConnected: () => boolean;
}>();

export let mountedClientBoundaries = new WeakSet<Node>();
export function resetMountedBoundaries() {
  mountedClientBoundaries = new WeakSet<Node>();
}
export const registeredHydrationModules = new Map<string, Record<string, any>>();
export const boundaryHydrationNotices = new Set<string>();

export function cleanupDisconnectedClientComponentScopes() {
  for (const [node, record] of clientBoundaryScopes.entries()) {
    if (!record.isConnected()) {
      // Só apagar a entrada do mapa deixa o handler scope órfão no registry
      // global: o callback continua recebendo broadcast depois que o nó saiu
      // do DOM. Isto acontece na navegação SPA, onde o router troca o conteúdo
      // do root e os nós das boundaries antigas nunca passam por `prev`.
      cleanupEventsScope(record.scope);
      cleanupHandlerScope(record.handlerScope);
      clientBoundaryScopes.delete(node);
    }
  }
}
