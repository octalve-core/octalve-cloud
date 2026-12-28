"use strict";
const assert = require("node:assert/strict");
const { chromium } = require(process.env.COMMERCE_PLAYWRIGHT_PATH || "playwright");
const base = process.env.COMMERCE_BROWSER_BASE || "http://127.0.0.1:4173";
const expectedTools = [
  "domain-name-search", "bulk-domain-search", "ai-domain-name-generator", "whois-lookup",
  "domain-expiry-checker", "compare-domain-sellers", "dns-lookup", "ssl-checker",
  "email-health-check", "redirect-checker", "website-speed-test", "malware-scan",
  "privacy-policy-generator", "terms-of-service-generator", "cookie-policy-generator",
].map(slug => "/tools/" + slug).concat("/tools");

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [320, 390, 768, 1024, 1279, 1280, 1440, 1920, 2048]) {
      const page = await browser.newPage({ viewport: { width, height: 760 } });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      // Do not contact production commerce endpoints during navigation testing.
      await page.route("https://api.cloud.octalve.com/**", route => route.abort());
      await page.route("https://console.cloud.octalve.com/**", route => route.abort());
      await page.goto(base + "/");
      const credit = page.locator("footer").getByRole("link", { name: "Octalve Holding", exact: true });
      assert.equal(await credit.getAttribute("href"), "https://www.octalve.com/");
      assert.match(await credit.locator("..").textContent(), /Powered by\s+Octalve Holding/);
      async function verifyBadges(locator) {
        for (const badge of await locator.all()) {
          const result = await badge.evaluate(el => {
            const style = getComputedStyle(el);
            const luminance = rgb => rgb.match(/\d+/g).slice(0, 3).map(Number).map(v => v / 255)
              .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
              .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
            const values = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
            return { height: el.getBoundingClientRect().height, ratio: (values[0] + 0.05) / (values[1] + 0.05), color: style.color };
          });
          assert.ok(result.height > 0 && result.height <= 16, "Compact badge height: " + result.height);
          assert.ok(result.ratio >= 4.5, "Badge contrast: " + result.ratio);
          assert.equal(result.color, "rgb(255, 255, 255)");
        }
      }
      await verifyBadges(page.locator("footer [data-nav-badge]:visible"));
      const mobile = width < 1280;
      const mode = mobile ? "mobile" : "desktop";
      const header = page.locator("header").filter({ has: page.getByRole("link", { name: "Octalve Cloud Home" }) }).first();
      const openMobile = header.getByRole("button", { name: "Open navigation" });
      if (mobile) {
        await openMobile.click();
        await page.locator("#cloud-mobile-navigation").waitFor({ state: "visible" });
      }
      const button = id => page.locator("#cloud-" + mode + "-" + id + "-trigger");
      const panel = id => page.locator("#cloud-" + mode + "-" + id + "-links");
      async function verifyMegaWidth(id) {
        const rect = await panel(id).boundingBox();
        const headerRect = await header.boundingBox();
        assert.ok(rect && headerRect && rect.x >= -1 && rect.x + rect.width <= width + 1, id + " panel exceeds viewport " + width);
        if (!mobile) {
          assert.ok(Math.abs(rect.x - headerRect.x) <= 1, id + " must align with left header edge at " + width);
          assert.ok(Math.abs(rect.x + rect.width - headerRect.x - headerRect.width) <= 1, id + " must align with right header edge at " + width);
          assert.ok(Math.abs(rect.y - headerRect.y - headerRect.height) <= 1, id + " must sit below header at " + width);
        } else if (width >= 768) {
          assert.ok(rect.width >= headerRect.width - 48, id + " tablet accordion must use available width at " + width);
        }
      }
      for (const [id, badge] of Object.entries({ hosting: "POPULAR", domains: "NEW", servers: "POWER", email: "NEW", resources: "HELP", tools: "FREE" })) {
        const tag = page.locator('[data-nav-group="' + id + '"]:visible').locator(":scope > button [data-nav-badge], :scope > a [data-nav-badge]");
        assert.equal(await tag.textContent(), badge);
      }
      await verifyBadges(header.locator("[data-nav-badge]:visible"));
      const free = page.locator('[data-nav-group="tools"]:visible > button [data-nav-badge]');
      assert.equal(await free.evaluate(el => getComputedStyle(el).backgroundColor), "rgb(230, 21, 37)");
      await button("resources").click();
      await panel("resources").waitFor({ state: "visible" });
      assert.equal(await button("resources").getAttribute("aria-expanded"), "true");
      assert.equal(await panel("resources").locator("a").count(), 9);
      await verifyMegaWidth("resources");
      await verifyBadges(panel("resources").locator("[data-nav-badge]:visible"));
      assert.equal(await panel("resources").locator('a[href="/tools"]').count(), 0);
      await button("tools").click();
      await panel("tools").waitFor({ state: "visible" });
      assert.equal(await panel("resources").isVisible(), false);
      const hrefs = await panel("tools").locator("a").evaluateAll(links => links.map(link => link.getAttribute("href").replace(/\/$/, "")));
      assert.deepEqual(hrefs.sort(), expectedTools.slice().sort());
      await verifyMegaWidth("tools");
      await verifyBadges(panel("tools").locator("[data-nav-badge]:visible"));
      const palette = [];
      for (const tone of ["free", "ai", "secure", "support"]) {
        palette.push(await panel("tools").locator('[data-icon-tone="' + tone + '"]').first().evaluate(el => {
          const style = getComputedStyle(el);
          return [style.backgroundColor, style.color];
        }));
      }
      assert.equal(new Set(palette.map(pair => pair[0])).size, 4);
      assert.equal(new Set(palette.map(pair => pair[1])).size, 4);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "horizontal overflow at " + width);
      await page.keyboard.press("Escape");
      assert.equal(await button("tools").getAttribute("aria-expanded"), "false");
      assert.equal(await button("tools").evaluate(el => el === document.activeElement), true);
      await button("tools").press("Enter");
      await panel("tools").waitFor({ state: "visible" });
      await page.keyboard.press("Tab");
      assert.ok(await panel("tools").evaluate(el => el.contains(document.activeElement)), "Tab should reach the first tool link");
      await page.keyboard.press("Escape");
      await button("hosting").click();
      await panel("hosting").waitFor({ state: "visible" });
      assert.equal(await panel("hosting").locator("a").count(), 3);
      if (!mobile) assert.ok(Math.abs((await panel("hosting").boundingBox()).width - 300) <= 1, "ordinary dropdown remains compact");
      await button("hosting").click();
      assert.equal(await panel("hosting").isVisible(), false);
      await button("tools").click();
      await panel("tools").locator('a[href^="/tools/cookie-policy-generator"]').click();
      await page.waitForURL("**/tools/cookie-policy-generator/");
      assert.equal(await panel("tools").isVisible(), false);
      if (mobile) await openMobile.click();
      await button("tools").click();
      assert.equal(await panel("tools").locator('a[href^="/tools/cookie-policy-generator"]').getAttribute("aria-current"), "page");
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#header-search-desktop").count(), 0);
      if (mobile) {
        const search = page.locator("#header-search-mobile");
        await search.fill("cookie policy");
        await page.locator("#header-search-mobile-results").locator('a[href^="/tools/cookie-policy-generator"]').waitFor();
        await search.press("Escape");
      }
      assert.equal(await header.getByRole("link", { name: "Octalve Cloud Home" }).count(), 1);
      await header.getByRole("button", { name: /Open cart/ }).waitFor();
      await header.getByRole("link", { name: "Sign In", exact: true }).waitFor();
      assert.deepEqual(errors, []);
      console.log("Header navigation passed at " + width + "px");
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
