// Flags script and style sources in skill samples that are unpinned, known-vulnerable or served by
// an untrusted third party, so a copied snippet cannot pull in a moving or hostile build.

import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";

// A version segment may also be a template placeholder that teaches the URL pattern.
const VERSION = String.raw`(?:\d|\{|\$\{)`;

const RULES = [
  { name: "Syncfusion CDN without a version", re: new RegExp(String.raw`cdn\.syncfusion\.com/ej2/(?!${VERSION})`, "g") },
  {
    name: "npm CDN package without a pinned version",
    re: new RegExp(
      String.raw`(?:cdn\.jsdelivr\.net/npm|unpkg\.com)/(?:@[\w.-]+/)?(?:[\w.-]|\$\{[^}]*\})+(?!@${VERSION})(?=[/"'\s)\]>\x60]|@latest|$)`,
      "gm",
    ),
  },
  { name: "cdnjs library without a version", re: new RegExp(String.raw`cdnjs\.cloudflare\.com/ajax/libs/[\w.-]+/(?!${VERSION})`, "g") },
  { name: "marked older than 15", re: /\bmarked[@/](?:0|[1-9]|1[0-4])\./g },
  { name: "dompurify older than 3", re: /\bdompurify[@/][0-2]\./gi },
  { name: "third-party mock endpoint", re: /beeceptor\.com/g },
  { name: "SRI placeholder", re: /sha384-\[HASH\]/g },
];

// Syncfusion CDN references with no versioned equivalent: prose links to the CDN root, pattern
// placeholders, and resources the CDN serves only outside versioned paths.
const ALLOWED_UNVERSIONED = [
  /^cdn\.syncfusion\.com\/ej2\/(?:\)|\.\.\.|\*\/|XX\.X\.XX\/)/,
  /^cdn\.syncfusion\.com\/ej2\/(?:locale\/|material-rtl\.css|richtexteditor-resources\/|dist\/ej2-pdfviewer-lib|dist\/ej2-base\/dist\/global\/cldr-data\/)/,
];

export function findUnsafeSources(text) {
  const found = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    // Lines marked ❌ show the anti-pattern on purpose.
    if (line.includes("❌")) return;
    for (const { name, re } of RULES) {
      re.lastIndex = 0;
      for (const m of line.matchAll(re)) {
        if (ALLOWED_UNVERSIONED.some((a) => a.test(line.slice(m.index)))) continue;
        found.push({ line: i + 1, rule: name, match: m[0] });
      }
    }
  });
  return found;
}

function* markdownFiles(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* markdownFiles(path);
    else if (entry.endsWith(".md")) yield path;
  }
}

export function checkSources(root, dirs) {
  const problems = [];
  for (const dir of dirs) {
    const abs = join(root, dir);
    try {
      statSync(abs);
    } catch {
      continue;
    }
    for (const file of markdownFiles(abs)) {
      for (const hit of findUnsafeSources(readFileSync(file, "utf-8"))) {
        problems.push(`unpinned or untrusted source at ${relative(root, file).replaceAll("\\", "/")}:${hit.line} (${hit.rule}: ${hit.match})`);
      }
    }
  }
  return problems;
}
