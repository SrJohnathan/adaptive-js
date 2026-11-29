/*
 * Índice de hidratação: uma passada por boundary no lugar de um walk por
 * instrução.
 *
 * O ponto do teste é a semântica do traversal, que precisa ser idêntica à dos
 * finders antigos: pular ilha aninhada, pular o range de um boundary, primeiro
 * `data-aid` vence. Sem DOM real no repo, o teste usa um DOM falso mínimo.
 */

import test from "node:test";
import assert from "node:assert/strict";

const ELEMENT_NODE = 1;
const COMMENT_NODE = 8;

class FakeNode {
  nodeType: number;
  data: string;
  parentNode: any = null;
  firstChild: any = null;
  nextSibling: any = null;
  attrs: Record<string, string> = {};

  constructor(nodeType: number, data = "") {
    this.nodeType = nodeType;
    this.data = data;
  }

  getAttribute(name: string) {
    return Object.prototype.hasOwnProperty.call(this.attrs, name) ? this.attrs[name] : null;
  }

  hasAttribute(name: string) {
    return Object.prototype.hasOwnProperty.call(this.attrs, name);
  }

  // findMatchingMarkerEnd avalia root.contains() mesmo no branch vazio.
  contains(node: any) {
    let current = node;
    while (current) {
      if (current === this) return true;
      current = current.parentNode;
    }
    return false;
  }
}

class FakeElement extends FakeNode {}

(globalThis as any).Node = { ELEMENT_NODE, COMMENT_NODE, TEXT_NODE: 3, DOCUMENT_FRAGMENT_NODE: 11 };
(globalThis as any).Element = FakeElement;

function link(parent: FakeNode, children: FakeNode[]) {
  parent.firstChild = children[0] ?? null;
  children.forEach((child, index) => {
    child.parentNode = parent;
    child.nextSibling = children[index + 1] ?? null;
  });
  return parent;
}

function el(attrs: Record<string, string> = {}, children: FakeNode[] = []) {
  const node = new FakeElement(ELEMENT_NODE);
  node.attrs = attrs;
  return link(node, children) as any;
}

function comment(data: string) {
  return new FakeNode(COMMENT_NODE, data) as any;
}

const { createHydrationIndex, createHydrationIndexBetweenMarkers } = await import(
  "../packages/web/dist/hy/hydrate/hydration-index.js"
);

test("indexa elementos por data-aid", () => {
  const b = el({ "data-aid": "b" });
  const root = el({}, [el({ "data-aid": "a" }), b, el({ "data-aid": "c" })]);

  const index = createHydrationIndex(root);

  assert.equal(index.element("b"), b);
  assert.equal(index.element("missing"), null);
});

test("o próprio root participa do índice", () => {
  const root = el({ "data-aid": "root" }, [el({ "data-aid": "child" })]);

  const index = createHydrationIndex(root);

  assert.equal(index.element("root"), root);
  assert.equal(index.element("child")?.getAttribute("data-aid"), "child");
});

test("primeiro data-aid vence", () => {
  const first = el({ "data-aid": "dup" });
  const second = el({ "data-aid": "dup" });
  const root = el({}, [first, second]);

  assert.equal(createHydrationIndex(root).element("dup"), first);
});

test("não desce em ilha aninhada, mas indexa o root dela", () => {
  const inner = el({ "data-aid": "inner" });
  const island = el({ "data-adaptive-client-module": "m", "data-aid": "island" }, [inner]);
  const root = el({}, [el({ "data-aid": "outer" }, [island])]);

  const index = createHydrationIndex(root);

  assert.equal(index.element("outer")?.getAttribute("data-aid"), "outer");
  assert.equal(index.element("island"), island, "o root da ilha aninhada entra no índice");
  assert.equal(index.element("inner"), null, "o interior da ilha aninhada pertence a ela");
});

test("pula o range inteiro de um boundary aninhado", () => {
  const hidden = el({ "data-aid": "hidden" });
  const after = el({ "data-aid": "after" });
  const root = el({}, [
    comment("adaptive-client-start:m:Island:{}"),
    hidden,
    comment("adaptive-client-end"),
    after,
  ]);

  const index = createHydrationIndex(root);

  assert.equal(index.element("hidden"), null);
  assert.equal(index.element("after"), after);
});

test("markerPair devolve start e end pelo texto do marcador", () => {
  const start = comment("adaptive-reactive-start:7");
  const end = comment("adaptive-reactive-end:7");
  const root = el({}, [el({ "data-aid": "x" }), start, end]);

  const pair = createHydrationIndex(root).markerPair("adaptive-reactive-start:7", "adaptive-reactive-end:7");

  assert.equal(pair.start, start);
  assert.equal(pair.end, end);
  assert.equal(createHydrationIndex(root).markerPair("nope", "nope").start, null);
});

test("índice entre marcadores respeita o range", () => {
  const inside = el({ "data-aid": "inside" });
  const outside = el({ "data-aid": "outside" });
  const start = comment("boundary-start");
  const end = comment("boundary-end");
  const parent = el({}, [outside, start, inside, end]);

  const index = createHydrationIndexBetweenMarkers(start, end);

  assert.equal(index.element("inside"), inside);
  assert.equal(index.element("outside"), null, "fora do range não entra");
  assert.equal(parent.firstChild, outside);
});

test("índice entre marcadores pula ilha aninhada", () => {
  const inner = el({ "data-aid": "inner" });
  const island = el({ "data-adaptive-client-module": "m", "data-aid": "island" }, [inner]);
  const start = comment("boundary-start");
  const end = comment("boundary-end");
  el({}, [start, island, end]);

  const index = createHydrationIndexBetweenMarkers(start, end);

  assert.equal(index.element("island"), island);
  assert.equal(index.element("inner"), null);
});

test("índice entre marcadores lê comentários do range", () => {
  const markerStart = comment("adaptive-list-start:3");
  const markerEnd = comment("adaptive-list-end:3");
  const start = comment("boundary-start");
  const end = comment("boundary-end");
  el({}, [start, markerStart, markerEnd, end]);

  const pair = createHydrationIndexBetweenMarkers(start, end).markerPair(
    "adaptive-list-start:3",
    "adaptive-list-end:3",
  );

  assert.equal(pair.start, markerStart);
  assert.equal(pair.end, markerEnd);
});
