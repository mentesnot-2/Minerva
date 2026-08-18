import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

test("build emits a production application shell", async () => {
  const html=await readFile(new URL("../dist/index.html",import.meta.url),"utf8");
  assert.match(html,/<html lang="en">/i);
  assert.match(html,/<title>Overview · Minerva<\/title>/i);
  assert.match(html,/id="root"/i);
  assert.match(html,/src="\/assets\/[^\"]+\.js"/i);
  assert.match(html,/href="\/assets\/[^\"]+\.css"/i);
  assert.doesNotMatch(html,/codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("build contains hashed JavaScript and stylesheet assets", async () => {
  const files=await readdir(new URL("../dist/assets/",import.meta.url));
  assert.ok(files.some((file)=>/^index-[\w-]+\.js$/.test(file)),"missing JavaScript bundle");
  assert.ok(files.some((file)=>/^index-[\w-]+\.css$/.test(file)),"missing stylesheet bundle");
});
