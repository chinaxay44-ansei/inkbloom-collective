import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import * as esbuild from "esbuild";

const root = process.cwd();
const entry = path.join(root, "src", "lib", "siteEntryLoader.ts");
const tempDir = path.join(tmpdir(), "inkbloom-site-entry-loader-test");
const outfile = path.join(tempDir, "siteEntryLoader.mjs");

assert.equal(existsSync(entry), true, "src/lib/siteEntryLoader.ts should exist");

await rm(tempDir, { recursive: true, force: true });
await mkdir(tempDir, { recursive: true });

await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile,
  logLevel: "silent",
});

const mod = await import(pathToFileURL(outfile).href);

assert.equal(mod.SITE_ENTRY_LOADER_SESSION_KEY, "dc-entry-loader-seen");
assert.equal(mod.SITE_ENTRY_LOADER_VIDEO_SRC, "/entry-loader/first-visit.mp4");

assert.equal(mod.shouldShowSiteEntryLoader(null), true);
assert.equal(mod.shouldShowSiteEntryLoader(undefined), true);
assert.equal(mod.shouldShowSiteEntryLoader("0"), true);
assert.equal(mod.shouldShowSiteEntryLoader("1"), false);

assert.equal(mod.shouldForceSiteEntryLoader(""), false);
assert.equal(mod.shouldForceSiteEntryLoader("?entryLoader=0"), false);
assert.equal(mod.shouldForceSiteEntryLoader("?entryLoader=1"), true);
assert.equal(mod.shouldForceSiteEntryLoader("?foo=bar&entryLoader=true"), true);

assert.equal(mod.shouldDismissSiteEntryLoader({ appReady: true, completedLoops: 0 }), false);
assert.equal(mod.shouldDismissSiteEntryLoader({ appReady: false, completedLoops: 1 }), false);
assert.equal(mod.shouldDismissSiteEntryLoader({ appReady: true, completedLoops: 1 }), true);
assert.equal(mod.shouldDismissSiteEntryLoader({ appReady: true, completedLoops: 3 }), true);

assert.equal(mod.shouldMuteSiteEntryLoaderLoop(0), false);
assert.equal(mod.shouldMuteSiteEntryLoaderLoop(1), true);
assert.equal(mod.shouldMuteSiteEntryLoaderLoop(8), true);

console.log("site entry loader rules passed");
