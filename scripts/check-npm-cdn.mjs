// Flags npm CDN references (jsDelivr, unpkg) in skill markdown that use an unscoped ej2-* name. Syncfusion publishes
// only @syncfusion/ej2-*, so an unscoped ej2-* name is unowned and can be registered by anyone. Other third-party
// libraries and version pinning of scoped packages are out of scope here.

import { readdirSync, readFileSync } from "fs";
import { join, relative } from "path";

export const ALLOWED_UNSCOPED = new Set();
const REF = /(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/((?:@[\w.-]+\/)?[\w.-]+)(@[^/\s"'`)<>]*)?/g;

export function findNpmCdnProblems(text) {
  const problems = [];
  text.split("\n").forEach((line, i) => {
    for (const m of line.matchAll(REF)) {
      const [, name, version] = m;
      if (!/^ej2-/.test(name) || ALLOWED_UNSCOPED.has(name)) continue;
      problems.push({ line: i + 1, reason: `unowned package ${name}${version ?? ""}` });
    }
  });
  return problems;
}

function* markdownFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "node_modules" && e.name !== ".git") yield* markdownFiles(p);
    } else if (e.name.endsWith(".md")) yield p;
  }
}

export function checkNpmCdn(root, dirs = ["syncfusion", "plugins", "sdlc-toolkit"]) {
  const errors = [];
  for (const d of dirs) {
    let files;
    try {
      files = [...markdownFiles(join(root, d))];
    } catch {
      continue;
    }
    for (const f of files) {
      for (const p of findNpmCdnProblems(readFileSync(f, "utf-8"))) {
        errors.push(`unpinned or unowned npm CDN package at ${relative(root, f)}:${p.line} (${p.reason})`);
      }
    }
  }
  return errors;
}
