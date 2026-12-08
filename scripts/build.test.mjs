import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pluginDigest, staleFiles } from "./build.mjs";

function repo() {
  const dir = mkdtempSync(join(tmpdir(), "digest-"));
  execFileSync("git", ["init", "-q"], { cwd: dir });
  mkdirSync(join(dir, "fixture-plugin/skills"), { recursive: true });
  writeFileSync(join(dir, "fixture-plugin/skills/SKILL.md"), "# skill\n");
  writeFileSync(join(dir, "fixture-plugin/mcp.json"), "{}\n");
  writeFileSync(join(dir, "outside.md"), "outside\n");
  execFileSync("git", ["add", "."], { cwd: dir });
  return dir;
}

test("the digest has the sha256 base64 form and is stable", () => {
  const dir = repo();
  const d = pluginDigest("fixture-plugin", dir);
  assert.match(d, /^sha256-[A-Za-z0-9+/]{43}=$/);
  assert.equal(pluginDigest("fixture-plugin", dir), d);
});

test("changing a byte, adding a file or renaming a file changes the digest", () => {
  const dir = repo();
  const before = pluginDigest("fixture-plugin", dir);
  writeFileSync(join(dir, "fixture-plugin/mcp.json"), "{ }\n");
  const edited = pluginDigest("fixture-plugin", dir);
  assert.notEqual(edited, before);
  writeFileSync(join(dir, "fixture-plugin/skills/extra.md"), "untracked counts too\n");
  const added = pluginDigest("fixture-plugin", dir);
  assert.notEqual(added, edited);
  renameSync(join(dir, "fixture-plugin/skills/extra.md"), join(dir, "fixture-plugin/skills/other.md"));
  assert.notEqual(pluginDigest("fixture-plugin", dir), added);
});

test("a file outside the plugin folder does not change the digest", () => {
  const dir = repo();
  const before = pluginDigest("fixture-plugin", dir);
  writeFileSync(join(dir, "outside.md"), "changed\n");
  writeFileSync(join(dir, "fixture-plugin-two.md"), "sibling prefix\n");
  assert.equal(pluginDigest("fixture-plugin", dir), before);
});

test("a generated file whose content differs is reported as stale", () => {
  const dir = repo();
  writeFileSync(join(dir, "index.json"), '{"digest":"old"}\n');
  assert.deepEqual(staleFiles({ "index.json": '{"digest":"new"}\n', "outside.md": "outside\n" }, dir), ["index.json"]);
});
