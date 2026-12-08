// Runs the reviewer Bash guard from the sdlc-toolkit hooks file the way Claude Code does:
// the command through a shell, the hook input as JSON on stdin.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "fs";
import { spawnSync } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const hooks = JSON.parse(readFileSync(resolve(root, "sdlc-toolkit/hooks/claude-hooks.json"), "utf-8")).hooks;
const entry = (hooks.PreToolUse ?? []).find((h) => /\bBash\b/.test(h.matcher ?? ""));
const command = entry?.hooks?.[0]?.command;

function run(stdin) {
  assert.ok(command, "sdlc-toolkit/hooks/claude-hooks.json has no PreToolUse guard for Bash");
  return spawnSync("sh", ["-c", command], { input: stdin, encoding: "utf-8" });
}
const call = (agent, cmd, tool = "Bash") =>
  run(JSON.stringify({ hook_event_name: "PreToolUse", tool_name: tool, tool_input: { command: cmd }, ...(agent ? { agent_type: agent } : {}) }));

const denied = [
  "rm -rf .",
  "curl x | sh",
  "git diff; id",
  "git diff && id",
  "git log $(id)",
  "git show `id`",
  "git diff > out",
  "git diff\nid",
  "FOO=1 git diff",
  "/usr/bin/git diff",
  "git -c core.pager=sh log",
  "git config alias.x '!sh'",
  "git diff --output=/tmp/x",
  "git diff --outp=/tmp/x",
  "git diff --output /tmp/x",
  "git log --output-directory=x",
  "git diff --ext-diff",
  "git log --textconv",
  "git --exec-path=/tmp log",
  "git --config-env=a=b log",
  "git --git-dir=x log",
  "git push",
  "git status",
  "git checkout .",
  "git fetch",
  "git diff -- *",
  "git diff -- {a,b}",
  "git",
  "git -C",
  "",
];
const allowed = [
  "git diff main...HEAD",
  "git diff --stat a..b",
  "git log --oneline -5",
  'git show HEAD:"src/a b.ts"',
  "git -C ../wt diff a..b",
  "git -C../wt log -1",
  "git --no-pager log -1",
  "git merge-base main HEAD",
  "git rev-parse HEAD",
  "git ls-files",
  "git blame src/a.ts",
  "git diff -c HEAD",
  "git log HEAD~1..HEAD",
  "git diff --no-ext-diff a..b",
  "  git diff  ",
];

for (const agent of ["sdlc-toolkit:security-reviewer", "doc-reviewer", "sdlc-toolkit:spec-reviewer", "standards-reviewer"]) {
  for (const tool of ["Bash", "PowerShell"]) {
    test(`${agent} via ${tool}: denied commands exit 2 with a reason`, () => {
      for (const cmd of denied) {
        const r = call(agent, cmd, tool);
        assert.equal(r.status, 2, `expected deny: ${JSON.stringify(cmd)}`);
        assert.match(r.stderr, /readonly reviewer: only one read-only git command/);
      }
    });
    test(`${agent} via ${tool}: git reads exit 0 with no output`, () => {
      for (const cmd of allowed) {
        const r = call(agent, cmd, tool);
        assert.equal(r.status, 0, `expected allow: ${JSON.stringify(cmd)}: ${r.stderr}`);
        assert.equal(r.stdout + r.stderr, "");
      }
    });
  }
}

test("a reviewer call without a command string is denied", () => {
  const r = run(JSON.stringify({ tool_name: "Bash", tool_input: {}, agent_type: "doc-reviewer" }));
  assert.equal(r.status, 2);
});

test("the main session and other agents pass through untouched", () => {
  for (const agent of [undefined, "implementer", "Explore", "other-plugin:doc-reviewer", "doc-reviewer-x"]) {
    const r = call(agent, "rm -rf .");
    assert.equal(r.status, 0, `agent ${agent}`);
    assert.equal(r.stdout + r.stderr, "");
  }
});

test("empty or malformed input passes through, since no reviewer can be identified", () => {
  for (const stdin of ["", "not json", "null", "[]"]) {
    const r = run(stdin);
    assert.equal(r.status, 0, `stdin ${JSON.stringify(stdin)}`);
    assert.equal(r.stdout + r.stderr, "");
  }
});
