import test from "node:test";
import assert from "node:assert/strict";
import { findNpmCdnProblems } from "./check-npm-cdn.mjs";

const bad = (s) => findNpmCdnProblems(s).length;

test("flags unscoped ej2 names, pinned or not", () => {
  assert.equal(bad('<script src="https://cdn.jsdelivr.net/npm/ej2-base@latest/dist/ej2-base.min.js"></script>'), 1);
  assert.equal(bad("https://cdn.jsdelivr.net/npm/ej2-base@33.1.44/x.js"), 1);
  assert.equal(bad("https://unpkg.com/ej2-locales@latest/src/es.json"), 1);
});
test("accepts scoped packages, other libraries and the Syncfusion CDN", () => {
  assert.equal(bad("https://cdn.jsdelivr.net/npm/@syncfusion/ej2-base@33.1.44/x.js"), 0);
  assert.equal(bad("https://cdn.jsdelivr.net/npm/@syncfusion/ej2-base@${version}/x.js"), 0);
  assert.equal(bad("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/x.css"), 0);
  assert.equal(bad("https://cdn.syncfusion.com/ej2/33.1.44/dist/ej2.min.js"), 0);
});
test("reports line numbers", () => {
  assert.equal(findNpmCdnProblems("a\nhttps://unpkg.com/ej2-foo@1.0.0/x.js")[0].line, 2);
});
