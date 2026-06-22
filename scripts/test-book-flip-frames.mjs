import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import * as esbuild from "esbuild";

const root = process.cwd();
const entry = path.join(root, "src", "lib", "bookFlipFrames.ts");
const frameDir = path.join(root, "public", "book-flip");
const tempDir = path.join(tmpdir(), "inkbloom-book-flip-test");
const outfile = path.join(tempDir, "bookFlipFrames.mjs");

assert.equal(existsSync(entry), true, "src/lib/bookFlipFrames.ts should exist");
assert.equal(existsSync(frameDir), true, "public/book-flip should exist");

await rm(tempDir, { recursive: true, force: true });
await mkdir(tempDir, { recursive: true });

const frameFiles = (await readdir(frameDir)).filter((name) => /^frame-\d{4}\.jpg$/.test(name));
frameFiles.sort((left, right) => left.localeCompare(right));

assert.equal(frameFiles.length, 145);

await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile,
  logLevel: "silent",
});

const mod = await import(pathToFileURL(outfile).href);

assert.equal(mod.BOOK_FLIP_FRAME_COUNT, 145);
assert.equal(mod.BOOK_FLIP_LAST_FRAME_INDEX, 144);
assert.deepEqual(mod.BOOK_FLIP_KEY_FRAMES, [0, 54, 90, 144]);
assert.equal(mod.BOOK_FLIP_KEY_FRAME_SNAP_RADIUS, 10);

assert.equal(mod.bookFlipFrameUrl(0), "/book-flip/frame-0001.jpg");
assert.equal(mod.bookFlipFrameUrl(7), "/book-flip/frame-0008.jpg");
assert.equal(mod.bookFlipFrameUrl(144), "/book-flip/frame-0145.jpg");
assert.equal(mod.bookFlipFrameUrl(-10), "/book-flip/frame-0001.jpg");
assert.equal(mod.bookFlipFrameUrl(999), "/book-flip/frame-0145.jpg");

assert.equal(mod.frameIndexFromScrollProgress(-1), 0);
assert.equal(mod.frameIndexFromScrollProgress(0), 0);
assert.equal(mod.frameIndexFromScrollProgress(0.5), 72);
assert.equal(mod.frameIndexFromScrollProgress(1), 144);
assert.equal(mod.frameIndexFromScrollProgress(2), 144);

assert.equal(mod.snapBookFlipFrame(43), 43);
assert.equal(mod.snapBookFlipFrame(44), 54);
assert.equal(mod.snapBookFlipFrame(54), 54);
assert.equal(mod.snapBookFlipFrame(64), 54);
assert.equal(mod.snapBookFlipFrame(65), 65);
assert.equal(mod.snapBookFlipFrame(80), 90);
assert.equal(mod.snapBookFlipFrame(90), 90);
assert.equal(mod.snapBookFlipFrame(100), 90);
assert.equal(mod.snapBookFlipFrame(101), 101);
assert.equal(mod.snapBookFlipFrame(138), 144);

console.log("book flip frame mapping tests passed");
