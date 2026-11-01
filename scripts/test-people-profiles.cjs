const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    for (const language of ["en", "zh"]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.addInitScript((value) => localStorage.setItem("dream-colour-language", value), language);
      await page.goto("http://127.0.0.1:5173/people", { waitUntil: "networkidle" });
      const section = page.locator(".profile-showcase");
      const cards = section.locator(".profile-featured-grid .profile-news-card");
      assert.equal(await cards.count(), 4);
      for (const [index, name] of ["Albert", "Snowy", "Luca", "Christin"].entries()) {
        assert.equal(await cards.nth(index).locator(".profile-news-title").innerText(), name);
        await cards.nth(index).scrollIntoViewIfNeeded();
        await cards.nth(index).locator("img").evaluate((image) => image.decode());
        assert.ok(await cards.nth(index).locator("img").evaluate((image) => image.naturalWidth > 0));
      }
      const roles = language === "en" ? ["Founder", "Sales Vice President", "Sales Director", "Sales Executive - USA"] : ["创始人", "销售副总裁", "销售总监", "美国销售专员"];
      assert.deepEqual(await cards.locator(".profile-news-role").allTextContents(), roles);
      assert.equal(await section.getByText("Elise Laurent").count(), 0);
      await section.locator(".profile-view-all-button").click();
      const allProfiles = page.locator(".profile-all-panel");
      assert.equal(await allProfiles.locator(".profile-news-card").count(), 4);
      await allProfiles.locator(".profile-drawer-close").click();
      await allProfiles.waitFor({ state: "detached" });
      await cards.nth(2).click();
      assert.equal(await page.getByRole("dialog").getByRole("heading", { name: "Luca" }).count(), 1);
      await page.close();
    }
    console.log("people profile checks passed");
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
