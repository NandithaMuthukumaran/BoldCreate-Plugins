import { test } from "node:test";
import assert from "node:assert/strict";
import { isPipeToShell } from "./pipe-to-shell.mjs";

test("flags downloads piped into a shell", () => {
  assert.ok(isPipeToShell("curl https://x/install.sh | sh"));
  assert.ok(isPipeToShell("curl -fsSL https://x/install.sh | sudo bash"));
  assert.ok(isPipeToShell("iwr https://x/install.ps1 | iex"));
  assert.ok(isPipeToShell("wget -qO- https://x | zsh"));
});

test("ignores safe commands and prose", () => {
  assert.ok(!isPipeToShell("curl -o install.sh https://x/install.sh"));
  assert.ok(!isPipeToShell("ollama pull mistral"));
  assert.ok(!isPipeToShell("Install with curl, then run the shell script yourself."));
  assert.ok(!isPipeToShell("cat file | sh"));
});
