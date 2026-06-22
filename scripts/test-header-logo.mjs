import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const logoPath = path.join(root, "src", "assets", "brand-logo.png");
const siteChromePath = path.join(root, "src", "components", "SiteChrome.tsx");
const siteChrome = readFileSync(siteChromePath, "utf8");

assert.equal(existsSync(logoPath), true, "src/assets/brand-logo.png should exist");
assert.match(siteChrome, /import\s+brandLogo\s+from\s+"..\/assets\/brand-logo\.png"/);
assert.match(siteChrome, /<img[\s\S]*src=\{brandLogo\}[\s\S]*alt="Dream Colour logo"/);
assert.match(siteChrome, /<span[\s\S]*Dream Colour/);
assert.ok(
  siteChrome.indexOf("src={brandLogo}") < siteChrome.indexOf("Dream Colour"),
  "logo should render before the Dream Colour brand text",
);

console.log("header logo contract passed");
