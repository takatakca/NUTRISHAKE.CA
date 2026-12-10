import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3721";
const browser = await chromium.launch();

try {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1280, height: 800 },
  ]) {
    const context = await browser.newContext({ viewport, locale: "fr-CA" });
    await context.route("**/*", (route) => {
      if (new URL(route.request().url()).origin === origin) return route.continue();
      return route.abort();
    });
    const page = await context.newPage();
    const response = await page.goto(origin + "/contact");
    assert.equal(response.status(), 200);
    const logo = page.locator("header img[src='/brands/nutrition-shake.webp']").first();
    assert.ok(await logo.evaluate((image) => image.complete && image.naturalWidth === 192));
    assert.equal(
      await page.locator("link[rel='canonical']").first().getAttribute("href"),
      "https://nutrishake.ca/contact",
    );

    await page
      .getByRole("button", { name: /Demander un rappel|Request a callback/i })
      .first()
      .click();
    const sheet = page.getByRole("dialog");
    const prepare = sheet.getByRole("button", { name: /Préparer la demande|Prepare request/i });
    await prepare.click();
    assert.equal(await page.locator("#cb-name").getAttribute("aria-invalid"), "true");
    assert.equal(await page.locator("#cb-phone").getAttribute("aria-invalid"), "true");
    await page.locator("#cb-name").fill("Essai local");
    await page.locator("#cb-phone").fill("5145550100");
    await page.locator("#cb-time").fill("Après 17 h & vendredi");
    await prepare.click();
    const draft = new URL(
      await sheet
        .getByRole("link", { name: /Ouvrir le brouillon|Open email draft/i })
        .getAttribute("href"),
    );
    assert.equal(draft.protocol, "mailto:");
    assert.equal(draft.pathname, "nutrishake.ca@gmail.com");
    assert.ok(draft.searchParams.get("body").includes("Après 17 h & vendredi"));
    assert.equal(await sheet.locator("a[href^='tel:']").getAttribute("href"), "tel:+14509994999");
    await page.keyboard.press("Escape");
    await sheet.waitFor({ state: "hidden" });
    console.log(
      `Verified contact form, official logo and canonical URL at ${viewport.width} × ${viewport.height}`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
