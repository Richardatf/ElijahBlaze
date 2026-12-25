import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
async function source(path, encoding = "utf8") { return readFile(new URL(path, root), encoding); }

test("builds the cinematic public homepage with manuscript-first navigation", async () => {
  const html = await source(".next/server/app/index.html");
  assert.match(html, /<title>Elijah Blaze — Beneath Eden<\/title>/);
  assert.match(html, /Some dreams are not your own\./);
  assert.match(html, /elijah-blaze-avatar\.png/);
  assert.match(html, /alt="Elijah Blaze in blue-and-gold guardian armor crowned by flame"/);
  assert.match(html, /href="\/game">Game<\/a>/);
  assert.match(html, /href="\/books">Books<\/a>/);
  assert.match(html, /href="#codex">Codex<\/a>/);
  assert.match(html, /href="#studio">Studio<\/a>/);
  assert.match(html, /href="#signal"/);
  assert.match(html, /href="\/books\/beneath-eden">Read Beneath Eden/);
  assert.match(html, /href="\/books#coloring-book">Story &amp; coloring book/);
  assert.match(html, /Two manuscripts ready to explore\./);
  assert.doesNotMatch(html, /STATUS<\/small>IN DEVELOPMENT/);
});

test("books hub labels two complete manuscripts and five planned volumes", async () => {
  const html = await source(".next/server/app/books.html");
  for (const title of ["Beneath Eden","The Guardian’s Dream","The Garden Below","The Shattered Architecture","The Seven Echoes","The Last Kavanah","The Flame Above Eden"]) {
    assert.ok(html.includes(title),title);
  }
  assert.match(html, /<link rel="canonical" href="https:\/\/elijahblaze\.com\/books"/);
  const visible = html; // RSC payloads escape angle brackets.
  assert.equal((visible.match(/>Planned volume<\/small>/g)||[]).length,5);
  assert.match(html, /href="\/books\/the-guardians-dream"/);
  assert.match(html, /beneath-eden-coloring-cover\.webp/);
  assert.match(html, /28 adventures to read and color/);
  assert.match(html, /Book I has an Amazon listing/);
  assert.match(html, /Release details for Book II have not yet been announced/);
  assert.doesNotMatch(html, /Buy now/i);
});

test("opens both actual chapter excerpts with clear bounded-preview labels", async () => {
  const openings = JSON.parse(await source("app/books/openings.json"));
  for (const [slug,chapter] of Object.entries(openings)) {
    const html = await source(`.next/server/app/books/${slug}.html`);
    assert.match(html, /Opening excerpt from the manuscript\. This is not the full chapter\./);
    assert.match(html, /Copyright © 2026 Richard Allen Lee/);
    assert.ok(html.includes(chapter.heading));
    for(const para of chapter.paragraphs) {
      const escaped = para.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      // React leaves typographic quotes intact, escaping ASCII quotes.
      assert.ok(html.includes(escaped),`Missing exact paragraph in ${slug}: ${para.slice(0,40)}`);
    }
    assert.match(html, /href="\/books">← Back to the books/);
  }
});

test("links only Book I to the author-supplied Amazon listing, with no tracking parameters", async () => {
  const exactHref = 'href="https://www.amazon.com/Beneath-Eden-Elijah-Blaze-Saga/dp/B0HX7ZS7TH"';
  for (const route of ["index", "books", "books/beneath-eden"]) {
    const html = await source(`.next/server/app/${route}.html`);
    assert.ok(html.includes(exactHref), route);
    assert.ok(html.includes("View Beneath Eden on Amazon"), route);
  }
  const bookTwo = await source(".next/server/app/books/the-guardians-dream.html");
  assert.doesNotMatch(bookTwo, /B0HX7ZS7TH|View Beneath Eden on Amazon/);
});

test("ships the exact official trailer with native opt-in controls and transcript", async () => {
  const html = await source(".next/server/app/index.html");
  const video = html.match(/<video[^>]*>/)?.[0] || "";
  assert.match(video, /controls=""/);
  assert.match(video, /preload="none"/);
  assert.match(video, /playsInline=""/i);
  assert.doesNotMatch(video, /autoplay/i);
  assert.match(video, /poster="\/assets\/elijah-blaze-saga-trailer-poster\.webp"/);
  assert.match(html, /src="\/assets\/elijah-blaze-saga-trailer\.mp4" type="video\/mp4"/);
  assert.match(html, /Read the trailer transcript/);
  assert.match(html, /href="https:\/\/youtu\.be\/ZOBcBA9isl4">Watch on YouTube/);
  assert.match(html, /Beneath the Arizona desert, something ancient is waking\./);
  assert.match(html, /Every choice brings him closer to the mystery\./);
  assert.match(html, /comics still unfolding in the Elijah Blaze saga\./);
  assert.match(html, /begin your journey at ElijahBlaze\.com\./);
  const bytes = await source("public/assets/elijah-blaze-saga-trailer.mp4", null);
  assert.equal(bytes.length,10412006);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),"45145707497768dda0454dfc557af1491137f2b53f7d8025fdd62d9a1d18b472");
  const poster = await source("public/assets/elijah-blaze-saga-trailer-poster.webp", null);
  assert.equal(poster.subarray(0,4).toString(),"RIFF");
  assert.equal(poster.subarray(8,12).toString(),"WEBP");
  assert.ok(html.indexOf('href="/books/beneath-eden">Read Beneath Eden') < html.indexOf('id="trailer"'));
});

test("preserves the Netlify Blaze Signal contract", async () => {
  const [component, staticForm] = await Promise.all([source("app/SignalSignup.tsx"),source("public/signal-form.html")]);
  for(const file of [component,staticForm]) {
    assert.match(file,/blaze-signal/);
    assert.match(file,/name=["']email["']/);
  }
  assert.match(component,/fetch\("\/signal-form\.html"/);
  assert.match(component,/name="source" value="elijahblaze\.com"/);
  assert.match(component,/data-netlify="true"/);
  assert.match(staticForm,/data-netlify="true"/);
});

test("ships the canonical guardian and accessible motion controls", async () => {
  const [avatar, css, agents, netlify, coloring] = await Promise.all([
    source("public/assets/elijah-blaze-avatar.png",null),source("app/globals.css"),source("AGENTS.md"),source("netlify.toml"),source("public/assets/beneath-eden-coloring-cover.webp",null),
  ]);
  assert.deepEqual([...avatar.subarray(0,8)],[137,80,78,71,13,10,26,10]);
  assert.match(agents,/canonical project avatar is `assets\/elijah-blaze-avatar\.png`/i);
  assert.equal(coloring.subarray(0,4).toString(),"RIFF");
  assert.equal(coloring.subarray(8,12).toString(),"WEBP");
  assert.match(css,/:focus-visible/);
  assert.match(css,/prefers-reduced-motion:\s*reduce/);
  assert.match(netlify,/@netlify\/plugin-nextjs/);
});
