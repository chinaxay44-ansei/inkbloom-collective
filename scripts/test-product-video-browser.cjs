const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  try {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport });
      let releaseVideo;
      const videoGate = new Promise((resolve) => { releaseVideo = resolve; });
      await page.route("**/product-videos/video-01.mp4", async (route) => {
        await videoGate;
        await route.continue();
      });
      await page.addInitScript(() => localStorage.setItem("dream-colour-language", "en"));
      await page.goto("http://127.0.0.1:5173/portfolio?entryLoader=0", { waitUntil: "domcontentloaded" });
      const section = page.getByRole("region", { name: "Product videos" });
      await section.scrollIntoViewIfNeeded();
      await section.getByText("Loading video").waitFor();
      assert.equal(await section.locator("video").evaluate((video) => Boolean(video.currentSrc)), false);
      releaseVideo();
      await page.waitForFunction(() => document.querySelector(".product-video-active video")?.readyState >= 2);
      assert.equal(await section.locator("video").count(), 1);
      assert.equal(await section.locator(".product-videos-track video").count(), 0, "playing video must not be inside the moving carousel track");
      assert.equal(await section.locator("video").evaluate((video) => video.muted), true);
      await section.getByRole("button", { name: "Unmute video" }).click();
      assert.equal(await section.locator("video").evaluate((video) => video.muted), false);
      await section.getByRole("button", { name: "Pause video" }).click();
      assert.equal(await section.locator("video").evaluate((video) => video.paused), true);
      for (let index = 1; index <= 6; index++) {
        await section.getByRole("button", { name: "Next video" }).click();
        await page.waitForFunction((expected) => document.querySelector(".product-video-count")?.textContent.startsWith(expected), String(index % 6 + 1).padStart(2, "0"));
        await page.waitForFunction(() => document.querySelector(".product-video-active video")?.readyState >= 2);
        assert.equal(await section.locator("video").count(), 1);
      }
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForFunction(() => document.querySelector(".product-video-active video")?.paused);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.close();
    }
    console.log("product video browser checks passed");
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
