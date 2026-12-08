import { test } from "node:test";
import assert from "node:assert/strict";
import { findUnsafeSources } from "./check-sources.mjs";

const flagged = (s) => findUnsafeSources(s).length > 0;

test("flags unpinned and untrusted sources", () => {
  for (const s of [
    '<script src="https://cdn.syncfusion.com/ej2/latest/ej2.min.js"></script>',
    '<link href="https://cdn.syncfusion.com/ej2/dist/ej2.min.js">',
    "https://cdn.syncfusion.com/ej2/ej2-buttons/styles/material.css",
    "https://cdn.syncfusion.com/ej2/fluent.css",
    "`https://cdn.syncfusion.com/ej2/latest/${theme}.css`",
    "https://cdn.jsdelivr.net/npm/marked@latest/marked.min.js",
    "https://cdn.jsdelivr.net/npm/marked/marked.min.js",
    "https://cdn.jsdelivr.net/npm/ej2-${theme}@latest/styles/${theme}.css",
    "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-navigations/styles/${theme}.css",
    "https://unpkg.com/botframework-directlinejs/dist/botframework-directline.js",
    "https://cdnjs.cloudflare.com/ajax/libs/marked/0.3.19/marked.js",
    "https://cdnjs.cloudflare.com/ajax/libs/marked/4.0.0/marked.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/dompurify/2.4.0/purify.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/jquery/latest/jquery.js",
    '"url": "https://mp9d2842e717a36a4c75.free.beeceptor.com/"',
    'integrity="sha384-[HASH]"',
  ]) {
    assert.ok(flagged(s), s);
  }
});

test("accepts pinned versions and placeholder templates", () => {
  for (const s of [
    "https://cdn.syncfusion.com/ej2/34.2.2/dist/ej2.min.js",
    "https://cdn.syncfusion.com/ej2/{version}/ej2.min.js",
    "`https://cdn.syncfusion.com/ej2/${version}/${theme}.css`",
    "https://cdn.jsdelivr.net/npm/marked@15.0.12/marked.min.js",
    "https://cdn.jsdelivr.net/npm/@syncfusion/ej2@24.2.3/dist/ej2.min.js",
    "https://cdn.jsdelivr.net/npm/es6-promise@4/dist/es6-promise.auto.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.2.6/purify.min.js",
    "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/dist/purify.min.js",
    "https://example.com/api/options",
    "❌ https://cdn.syncfusion.com/ej2/latest/dist/ej2.min.js",
    "Download from [Syncfusion CDN](https://cdn.syncfusion.com/ej2/)",
    "`https://cdn.syncfusion.com/ej2/...`",
    "https://cdn.syncfusion.com/ej2/XX.X.XX/ej2.css",
    "https://cdn.syncfusion.com/ej2/locale/de.js",
    "https://cdn.syncfusion.com/ej2/dist/ej2-base/dist/global/cldr-data/numbers.json",
  ]) {
    assert.deepEqual(findUnsafeSources(s), [], s);
  }
});

test("reports the line of each hit", () => {
  const hits = findUnsafeSources("ok\nhttps://cdn.syncfusion.com/ej2/latest/ej2.css\n");
  assert.equal(hits.length, 1);
  assert.equal(hits[0].line, 2);
});
