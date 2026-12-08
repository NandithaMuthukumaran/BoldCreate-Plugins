// Skills are read by agents that may run commands verbatim, so a download piped into a shell
// would execute an unreviewed remote script. Skills link to the vendor's install docs instead.
// tests/ folders are skipped: their scenarios quote such commands on purpose, to check that agents refuse them.
import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";

const PIPE_TO_SHELL =
  /\b(curl|wget|iwr|irm|Invoke-WebRequest|Invoke-RestMethod)\b[^\n|]*\|\s*(sudo\s+)?(sh|bash|zsh|iex|Invoke-Expression)\b/i;

export const isPipeToShell = (line) => PIPE_TO_SHELL.test(line);

export const SCANNED_DIRS = ["syncfusion", "plugins", "sdlc-toolkit"];

function* markdownFiles(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git" || entry === "tests") continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* markdownFiles(path);
    else if (entry.endsWith(".md")) yield path;
  }
}

export function findPipeToShell(root, dirs = SCANNED_DIRS) {
  const hits = [];
  for (const d of dirs) {
    for (const file of markdownFiles(join(root, d))) {
      readFileSync(file, "utf-8")
        .split("\n")
        .forEach((line, i) => {
          if (isPipeToShell(line)) hits.push(`${relative(root, file).replaceAll("\\", "/")}:${i + 1}`);
        });
    }
  }
  return hits;
}
