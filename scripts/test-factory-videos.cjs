const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.addInitScript(() => localStorage.setItem("dream-colour-language", "en"));
    await page.goto("http://127.0.0.1:5173/capabilities", { waitUntil: "domcontentloaded" });
    await page.waitForLoadState("networkidle");
    const showcase = page.getByRole("region", { name: "Factory videos" });
    await showcase.scrollIntoViewIfNeeded({ timeout: 5000 });
    await page.evaluate(() => window.scrollTo(0, document.querySelector(".product-videos").getBoundingClientRect().top + window.scrollY - 100));
    await page.waitForFunction(() => document.querySelector(".product-video-active video")?.readyState >= 2);
    assert.match(await showcase.locator(".product-video-count").innerText(), /01\s*\/\s*06/);
    assert.equal(await showcase.locator("video").evaluate((video) => video.muted), true);
    await showcase.getByRole("button", { name: "Unmute video" }).click();
    assert.equal(await showcase.locator("video").evaluate((video) => video.muted), false);
    for (let index = 1; index <= 6; index++) {
      await showcase.getByRole("button", { name: "Next video" }).click();
      await page.waitForFunction((value) => document.querySelector(".product-video-count")?.textContent.startsWith(value), String(index % 6 + 1).padStart(2, "0"));
      await page.waitForFunction(() => document.querySelector(".product-video-active video")?.readyState >= 2);
    }
    await showcase.getByRole("button", { name: "Pause video" }).click();
    assert.equal(await showcase.locator("video").evaluate((video) => video.paused), true);
    await page.setViewportSize({ width: 390, height: 844 });
    await showcase.scrollIntoViewIfNeeded();
    await page.evaluate(() => {
      const stage = document.querySelector(".product-videos-stage");
      const start = new Touch({ identifier: 1, target: stage, clientX: 300, clientY: 400 });
      const end = new Touch({ identifier: 1, target: stage, clientX: 100, clientY: 400 });
      stage.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [start], changedTouches: [start] }));
      stage.dispatchEvent(new TouchEvent("touchend", { bubbles: true, touches: [], changedTouches: [end] }));
    });
    await page.waitForFunction(() => document.querySelector(".product-video-count")?.textContent.startsWith("02"));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
    console.log("factory video showcase checks passed");
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
