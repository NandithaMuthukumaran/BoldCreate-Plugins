import { test } from "node:test";
import assert from "node:assert/strict";
import { checkKit, checkReadonlyGuard } from "./check-kit.mjs";

const reviewer = { name: "fixture-reviewer", tools: "Read, Grep, Glob, Bash", readonly: true };
const guardHooks = (names) => ({
  PreToolUse: [{ matcher: "Bash|PowerShell", hooks: [{ type: "command", command: `node -e 'const R=new Set([${names.map((n) => `"${n}"`).join(",")}]); "readonly reviewer"'` }] }],
});

test("a readonly agent with Bash fails when there is no guard", () => {
  assert.equal(checkReadonlyGuard([reviewer], undefined).length, 1);
  assert.equal(checkReadonlyGuard([reviewer], { SessionStart: [] }).length, 1);
  assert.match(checkReadonlyGuard([reviewer], {})[0], /no PreToolUse guard/);
});

test("a readonly agent with Bash fails when the guard does not list it", () => {
  const errors = checkReadonlyGuard([reviewer], guardHooks(["doc-reviewer"]));
  assert.deepEqual(errors.length, 1);
  assert.match(errors[0], /agents\/fixture-reviewer\.md: readonly with Bash/);
});

test("a listed readonly agent, or an agent without readonly or Bash, passes", () => {
  assert.deepEqual(checkReadonlyGuard([reviewer], guardHooks(["fixture-reviewer"])), []);
  assert.deepEqual(checkReadonlyGuard([{ ...reviewer, readonly: false }], undefined), []);
  assert.deepEqual(checkReadonlyGuard([{ ...reviewer, tools: "Read, Grep" }], undefined), []);
});

test("the sdlc-toolkit kit passes", () => {
  assert.deepEqual(checkKit("sdlc-toolkit").errors, []);
});
