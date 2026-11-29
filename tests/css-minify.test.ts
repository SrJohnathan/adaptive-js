/*
 * Minificador de CSS: o que ele pode e o que não pode tocar.
 *
 * A regra antiga removia espaço em volta de `:` também, o que transforma
 * `.a :hover` (descendente) em `.a:hover` (o próprio elemento) e corrompe
 * valores entre aspas. Estes casos fixam o comportamento correto.
 *
 * O custo aceito: `color: red` mantém o espaço depois dos dois-pontos.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { minifyCss } from "../packages/ci/dist/css-minify.js";

test("preserva espaço em seletor descendente com pseudo-classe", () => {
  assert.equal(minifyCss(".a :hover { color: red }"), ".a :hover{color: red}");
  assert.equal(minifyCss(".a ::before { content: '' }"), ".a ::before{content: ''}");
  assert.equal(minifyCss(".prose :first-child { margin: 0 }"), ".prose :first-child{margin: 0}");
  assert.equal(minifyCss(".card > :focus-visible { outline: 0 }"), ".card > :focus-visible{outline: 0}");
});

test("não mexe no conteúdo de valores entre aspas", () => {
  assert.equal(minifyCss('[data-x="a, b"] { color: red }'), '[data-x="a, b"]{color: red}');
  assert.equal(minifyCss('a::after { content: "x, y" }'), 'a::after{content: "x, y"}');
  assert.equal(minifyCss('a::after { content: "x   y" }'), 'a::after{content: "x   y"}');
  assert.equal(minifyCss('a::after { content: "x; y" }'), 'a::after{content: "x; y"}');
  assert.equal(minifyCss('a::after { content: "x \\" y" }'), 'a::after{content: "x \\" y"}');
});

test("remove comentários", () => {
  assert.equal(minifyCss("/* nota */ a { color: red }"), "a{color: red}");
  assert.equal(minifyCss("a { /* meio */ color: red }"), "a{color: red}");
});

test("remove espaço em volta de chaves e ponto e vírgula", () => {
  assert.equal(minifyCss("a { color: red ; }"), "a{color: red}");
  assert.equal(minifyCss("a{color:red;}"), "a{color:red}");
  assert.equal(minifyCss("  a  {  color : red  }  "), "a{color : red}");
});

test("colapsa espaços e não deixa sobra nas pontas", () => {
  assert.equal(minifyCss("\n\n  a   {\n color:  red\n }\n\n"), "a{color: red}");
});

test("media query continua válida", () => {
  assert.equal(
    minifyCss("@media (min-width: 600px) { .a { color: red } }"),
    "@media (min-width: 600px){.a{color: red}}",
  );
});

test("regressão: o caso que quebrava em produção", () => {
  const before = ".card :hover { color: red }";
  const after = minifyCss(before);

  // `.card:hover` mudaria o alvo do seletor; `.card :hover` é descendente.
  assert.notEqual(after, ".card:hover{color: red}");
  assert.match(after, /^\.card :hover\{/);
});
