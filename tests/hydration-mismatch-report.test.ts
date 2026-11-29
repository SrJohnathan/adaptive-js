/*
 * Boundary inerte precisa deixar rastro mesmo em produção.
 *
 * Quando o manifest do server não bate com o que o client coletou, as
 * instruções não são aplicadas e a ilha fica sem interatividade. Antes o único
 * aviso era `console.warn` dentro de `isHydrationDebugEnabled()`, então em
 * produção não sobrava nada.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { clearHydrationMismatches, getHydrationMismatches } from "@adaptive-js/web";
import { adoptExistingBoundary } from "../packages/web/dist/hy/boundary/hydrate.js";

function withDebugOff(fn: () => void) {
  const env = (globalThis as any).process?.env ?? {};
  const before = env.ADAPTIVE_PUBLIC_DEBUG_HYDRATION;
  delete env.ADAPTIVE_PUBLIC_DEBUG_HYDRATION;

  try {
    fn();
  } finally {
    if (before !== undefined) env.ADAPTIVE_PUBLIC_DEBUG_HYDRATION = before;
  }
}

test("boundary inerte reporta sem a flag de debug", () => {
  withDebugOff(() => {
    clearHydrationMismatches();

    adoptExistingBoundary({
      debugName: "Counter",
      boundaryId: "b7",
      instructions: [],
      unsupportedFeatures: ["manifest:event:0:1", "manifest:ref:2:3"],
      snapshot: () => [],
    });

    const entries = getHydrationMismatches();

    assert.equal(entries.length, 1, "precisa registrar sem ADAPTIVE_PUBLIC_DEBUG_HYDRATION");
    assert.equal(entries[0].path, "hydrate.boundary.b7");
    assert.match(entries[0].found ?? "", /manifest:event:0:1/);
    assert.match(entries[0].message, /left inert/);
  });
});

test("usa o debugName quando não há boundaryId", () => {
  withDebugOff(() => {
    clearHydrationMismatches();

    adoptExistingBoundary({
      debugName: "Widget",
      instructions: [],
      unsupportedFeatures: ["manifest:missing"],
      snapshot: () => [],
    });

    assert.equal(getHydrationMismatches()[0].path, "hydrate.boundary.Widget");
  });
});

test("boundary sem divergência não reporta nada", () => {
  withDebugOff(() => {
    clearHydrationMismatches();

    adoptExistingBoundary({
      debugName: "Ok",
      boundaryId: "b9",
      instructions: [],
      unsupportedFeatures: [],
      snapshot: () => [],
    });

    assert.equal(getHydrationMismatches().length, 0);
  });
});
