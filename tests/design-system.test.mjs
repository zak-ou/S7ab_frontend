import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// Run the TSX primitive with the existing Node test runner.
const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../src/components/ui/Button.tsx", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});
const exports = {};
new Function("require", "exports", outputText)(require, exports);
const render = (props) => renderToStaticMarkup(createElement(exports.Button, props, "Envoyer"));

test("Un bouton en chargement est désactivé et annonce son état", () => {
  const html = render({ loading: true });
  assert.match(html, /disabled=""/);
  assert.match(html, /aria-busy="true"/);
  assert.match(html, /Envoyer/);
});
test("Le bouton actif conserve son type et le mode désactivé natif", () => {
  assert.doesNotMatch(render({}), /disabled=""/);
  assert.match(render({}), /type="button"/);
  assert.match(render({ type: "submit", disabled: true }), /type="submit"/);
  assert.match(render({ disabled: true }), /disabled=""/);
});
test("La variante destructive historique reste compatible", () => {
  assert.equal(render({ variant: "destructive" }), render({ variant: "danger" }));
});
