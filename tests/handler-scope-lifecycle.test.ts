/*
 * Regressão: handler scope de boundary que saiu do DOM.
 *
 * Três níveis:
 *
 * 1. Sweep de desconectados (registry.ts) — CORRIGIDO. Quando o runtime detecta
 *    uma boundary desconectada, além de apagar a entrada do mapa ele agora
 *    limpa o events scope e o handler scope. É o caminho da navegação SPA, em
 *    que o router troca o conteúdo do root e os nós antigos nunca passam por
 *    `prev`.
 *
 * 2. Remoção crua do nó (innerHTML = "", container.remove()) — resolvida pela
 *    API explícita disposeBoundary(container), que precisa ser chamada antes de
 *    mexer no DOM. Sem ela, o callback órfão continua no registry global até a
 *    próxima hidratação; o teste "remoção crua" fixa esse comportamento de
 *    propósito.
 *
 * 3. Boundary que não renderiza nós — o isConnected cai no container de
 *    montagem, porque os marcadores são removidos depois da hidratação. Esse
 *    caminho não tem teste aqui: exige DOM real para exercitar o mount.
 */

import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  clearHandlers,
  cleanupHandlerScope,
  createEffectScope,
  createHandler,
  createHandlerScope,
  disposeBoundary,
  hasHandler,
  runWithHandlerScope,
  useHandler,
} from "@adaptive-js/web";

type BoundaryRecord = {
  scope: unknown;
  handlerScope: ReturnType<typeof createHandlerScope>;
  nodes: () => Node[];
  isConnected: () => boolean;
};

type RegistryModule = {
  clientBoundaryScopes: Map<Node, BoundaryRecord>;
  cleanupDisconnectedClientComponentScopes: () => void;
};

// Os testes rodam contra dist/ (como todos os outros do repo). O registry não
// é exportado pela API pública, então o caminho é resolvido a partir de
// dist-test/ para o mesmo módulo que @adaptive-js/web carrega.
async function loadRegistry(): Promise<RegistryModule | null> {
  const url = new URL("../packages/web/dist/hy/boundary/registry.js", import.meta.url);
  if (!existsSync(fileURLToPath(url))) return null;
  return (await import(url.href)) as RegistryModule;
}

// Stub mínimo de nó: disposeBoundary só usa contains().
function makeNode(children: any[] = []) {
  const node: any = { isConnected: true };
  node.contains = (other: any) => other === node || children.includes(other);
  return node as Node;
}

test("sweep limpa o handler scope da boundary desconectada", async (t: TestContext) => {
  const registry = await loadRegistry();
  if (!registry) return t.skip("packages/web/dist ausente; rode npm run build");

  const id = "lifecycle:sweep-disconnected";
  const calls: string[] = [];

  const handlerScope = createHandlerScope("boundary-antiga");
  runWithHandlerScope(handlerScope, () => {
    createHandler(id, () => calls.push("antiga"));
  });

  const node = {} as Node;
  registry.clientBoundaryScopes.set(node, {
    scope: createEffectScope("boundary-antiga"),
    handlerScope,
    nodes: () => [],
    isConnected: () => false,
  });

  assert.equal(hasHandler(id), true);

  registry.cleanupDisconnectedClientComponentScopes();

  assert.equal(registry.clientBoundaryScopes.has(node), false, "registro sai do mapa");
  assert.equal(hasHandler(id), false, "callback órfão sai do registry global");

  useHandler(id)("payload");
  assert.deepEqual(calls, [], "nada dispara depois do sweep");
});

test("sweep preserva a boundary conectada", async (t: TestContext) => {
  const registry = await loadRegistry();
  if (!registry) return t.skip("packages/web/dist ausente; rode npm run build");

  const id = "lifecycle:sweep-connected";
  const calls: string[] = [];

  const handlerScope = createHandlerScope("boundary-viva");
  runWithHandlerScope(handlerScope, () => {
    createHandler(id, () => calls.push("viva"));
  });

  const node = {} as Node;
  registry.clientBoundaryScopes.set(node, {
    scope: createEffectScope("boundary-viva"),
    handlerScope,
    nodes: () => [],
    isConnected: () => true,
  });

  registry.cleanupDisconnectedClientComponentScopes();

  assert.equal(registry.clientBoundaryScopes.has(node), true, "registro continua no mapa");
  assert.equal(hasHandler(id), true);

  useHandler(id)("payload");
  assert.deepEqual(calls, ["viva"]);

  registry.clientBoundaryScopes.delete(node);
  cleanupHandlerScope(handlerScope);
});

test("disposeBoundary limpa boundary cujo marcador já saiu do DOM", async (t: TestContext) => {
  const registry = await loadRegistry();
  if (!registry) return t.skip("packages/web/dist ausente; rode npm run build");

  const id = "lifecycle:dispose-detached-marker";
  const calls: string[] = [];

  const handlerScope = createHandlerScope("modal");
  runWithHandlerScope(handlerScope, () => {
    createHandler(id, () => calls.push("modal"));
  });

  const mounted = makeNode();
  const container = makeNode([mounted]);
  // Depois da hidratação o marcador não está mais no DOM: contains() nunca o
  // encontra, então a contenção tem que passar pelos nós montados.
  const detachedMarker = makeNode();

  registry.clientBoundaryScopes.set(detachedMarker, {
    scope: createEffectScope("modal"),
    handlerScope,
    nodes: () => [mounted],
    isConnected: () => true,
  });

  const disposed = disposeBoundary(container);

  assert.equal(disposed, 1);
  assert.equal(registry.clientBoundaryScopes.has(detachedMarker), false);
  assert.equal(hasHandler(id), false);

  useHandler(id)("payload");
  assert.deepEqual(calls, [], "handlers da boundary descartada param de disparar");
});

test("disposeBoundary não toca boundary de outro container", async (t: TestContext) => {
  const registry = await loadRegistry();
  if (!registry) return t.skip("packages/web/dist ausente; rode npm run build");

  const id = "lifecycle:dispose-other-container";
  const calls: string[] = [];

  const handlerScope = createHandlerScope("outro-modal");
  runWithHandlerScope(handlerScope, () => {
    createHandler(id, () => calls.push("outro"));
  });

  const mounted = makeNode();
  const container = makeNode();
  const other = makeNode([mounted]);

  registry.clientBoundaryScopes.set(other, {
    scope: createEffectScope("outro-modal"),
    handlerScope,
    nodes: () => [mounted],
    isConnected: () => true,
  });

  assert.equal(disposeBoundary(container), 0);
  assert.equal(registry.clientBoundaryScopes.has(other), true);
  assert.equal(hasHandler(id), true);

  useHandler(id)("payload");
  assert.deepEqual(calls, ["outro"]);

  registry.clientBoundaryScopes.delete(other);
  cleanupHandlerScope(handlerScope);
});

test("disposeBoundary aceita o próprio nó da boundary", async (t: TestContext) => {
  const registry = await loadRegistry();
  if (!registry) return t.skip("packages/web/dist ausente; rode npm run build");

  const id = "lifecycle:dispose-self";
  const handlerScope = createHandlerScope("self");

  runWithHandlerScope(handlerScope, () => createHandler(id, () => {}));

  const container = makeNode();
  registry.clientBoundaryScopes.set(container, {
    scope: createEffectScope("self"),
    handlerScope,
    nodes: () => [],
    isConnected: () => true,
  });

  assert.equal(disposeBoundary(container), 1);
  assert.equal(hasHandler(id), false);
});

test("remoção crua do nó ainda deixa o callback órfão (gap conhecido)", () => {
  const id = "lifecycle:innerHTML-reset";
  const calls: string[] = [];

  const removedBoundary = createHandlerScope("boundary-antiga");
  runWithHandlerScope(removedBoundary, () => {
    createHandler(id, () => calls.push("antiga"));
  });

  // O nó sai do DOM por fora do runtime e ninguém chamou disposeBoundary:
  // nenhum sweep roda, nada chama cleanupHandlerScope.

  const newBoundary = createHandlerScope("boundary-nova");
  runWithHandlerScope(newBoundary, () => {
    createHandler(id, () => calls.push("nova"));
  });

  useHandler(id)("payload");

  // Ainda dispara "antiga". Só muda com disposeBoundary (ou rede de segurança).
  assert.deepEqual(calls, ["antiga", "nova"]);
});

test("cleanupHandlerScope explícito resolve o cenário", () => {
  const id = "lifecycle:explicit-cleanup";
  const calls: string[] = [];

  const removedBoundary = createHandlerScope("antiga");
  runWithHandlerScope(removedBoundary, () => {
    createHandler(id, () => calls.push("antiga"));
  });

  cleanupHandlerScope(removedBoundary);

  const newBoundary = createHandlerScope("nova");
  runWithHandlerScope(newBoundary, () => {
    createHandler(id, () => calls.push("nova"));
  });

  useHandler(id)("payload");

  assert.deepEqual(calls, ["nova"]);
});

test("createHandler no mesmo scope substitui o callback anterior", () => {
  const id = "lifecycle:replace-same-scope";
  const calls: string[] = [];
  const scope = createHandlerScope("mesmo-scope");

  runWithHandlerScope(scope, () => {
    createHandler(id, () => calls.push("primeiro"));
    createHandler(id, () => calls.push("segundo"));
  });

  useHandler(id)();

  assert.deepEqual(calls, ["segundo"]);
});

test("clearHandlers(id) limpa o registry global e os scopes", () => {
  const id = "lifecycle:clear-scopes";
  const first = createHandlerScope("primeiro");
  const second = createHandlerScope("segundo");

  runWithHandlerScope(first, () => createHandler(id, () => {}));
  runWithHandlerScope(second, () => createHandler(id, () => {}));

  assert.equal(hasHandler(id), true);

  clearHandlers(id);

  assert.equal(hasHandler(id), false, "registry global fica vazio");
  assert.equal(first.handlers.has(id), false, "scope não guarda handler morto");
  assert.equal(second.handlers.has(id), false);
});

test("clearHandlers() sem id limpa todos os handlers e os scopes", () => {
  const scopeA = createHandlerScope("a");
  const scopeB = createHandlerScope("b");

  runWithHandlerScope(scopeA, () => createHandler("lifecycle:clear-all:a", () => {}));
  runWithHandlerScope(scopeB, () => createHandler("lifecycle:clear-all:b", () => {}));

  assert.equal(hasHandler("lifecycle:clear-all:a"), true);

  clearHandlers();

  assert.equal(hasHandler("lifecycle:clear-all:a"), false);
  assert.equal(hasHandler("lifecycle:clear-all:b"), false);
  assert.equal(scopeA.handlers.size, 0);
  assert.equal(scopeB.handlers.size, 0);
});

test("createHandler dentro de outro handler é rejeitado", () => {
  const id = "lifecycle:nested-create";
  const scope = createHandlerScope("nested");

  runWithHandlerScope(scope, () => {
    createHandler(id, () => {
      createHandler("lifecycle:nested-create:child", () => {});
    });
  });

  assert.throws(() => useHandler(id)(), /não pode ser chamado dentro de outro handler/);
});
