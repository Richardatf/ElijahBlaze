import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { saga, chapters } from "../app/books/story.ts";

test("keeps seven distinct and ordered volumes", () => {
 assert.deepEqual(saga.map(b => b.number), ["01","02","03","04","05","06","07"]);
 assert.equal(new Set(saga.map(b=>b.color)).size,7);
 assert.equal(new Set(saga.map(b=>b.symbol)).size,7);
 assert.equal(saga[0].title,"Beneath Eden");
});
test("provides two illustrated, substantive draft chapters", async () => {
 assert.equal(chapters.length,2);
 for (const chapter of chapters) {
  assert.ok(chapter.paragraphs.join(" ").split(/\s+/).length >= 400);
  assert.ok(chapter.alt);
  const bytes = await readFile(new URL("../public"+chapter.image,import.meta.url));
  assert.equal(bytes.toString("ascii",0,4),"RIFF");
  assert.equal(bytes.toString("ascii",8,12),"WEBP");
 }
});
