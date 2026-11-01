const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { PNG } = require("pngjs");

(async () => {
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  try {
    const page = await browser.newPage();
    const requests = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto("http://127.0.0.1:5173/?entryLoader=1", { waitUntil: "load" });
    assert.equal(await page.getByLabel("Loading Dream Colour").count(), 0, "first visit should not show a loader");
    assert.equal(requests.some((url) => url.includes("/entry-loader/")), false, "first visit should not download the intro video");
    assert.equal(await page.locator("main h1").isVisible(), true, "homepage content should be visible immediately");
    await page.waitForTimeout(1500);
    assert.ok(requests.filter((url) => url.includes("/book-flip/")).length < 30, "initial visit should not download the entire frame sequence");
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5));
    await page.waitForFunction(() => document.querySelector("canvas")?.getContext("2d")?.getImageData(0, 0, 1, 1).data[3] > 0);
    await page.waitForTimeout(500);
    assert.ok(requests.some((url) => /frame-(?:00[4-9]\d|01\d\d)\.jpg/.test(url)), "scrolling should load frames near the current position");
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      const canvas = page.locator("#manifesto canvas");
      await canvas.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const first = PNG.sync.read(await canvas.screenshot());
      await page.waitForTimeout(1000);
      const second = PNG.sync.read(await canvas.screenshot());
      let lit = 0;
      let changed = 0;
      for (let i = 0; i < first.data.length; i += 400) {
        if (first.data[i] + first.data[i + 1] + first.data[i + 2] > 45) lit++;
        if (Math.abs(first.data[i] - second.data[i]) + Math.abs(first.data[i + 1] - second.data[i + 1]) + Math.abs(first.data[i + 2] - second.data[i + 2]) > 20) changed++;
      }
      assert.ok(lit > 50, "WebGL scene should render visible pixels");
      assert.ok(changed > 10, "WebGL scene should animate while visible");
    }
    for (const path of ["/about", "/capabilities", "/portfolio", "/people", "/contact"]) {
      const response = await page.goto(`http://127.0.0.1:5173${path}`, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, `${path} should load`);
      assert.equal(await page.locator("main").isVisible(), true, `${path} content should be visible`);
    }
    console.log("site startup performance checks passed");
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
