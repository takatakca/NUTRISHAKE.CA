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

    // The initial SSR button is visible before React attaches the click handler.
    // HtmlLangSync applies the fr-CA browser locale in a client-side effect.
    await page.waitForFunction(() => document.documentElement.lang === "fr-CA");
    const callback = /Demander un rappel|Request a callback/i;
    await page.getByRole("main").getByRole("button", { name: callback }).click();
    const sheet = page.getByRole("dialog", { name: callback });
    await sheet.waitFor({ state: "visible" });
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
    // Make sure navigation, language selection and local drafts work after hydration.
    await page.waitForFunction(() => document.documentElement.lang === "fr-CA");
    const skip = page.locator("[data-skip-content]");
    await skip.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement?.tagName), "MAIN");
    for (const href of [
      "/franchise",
      "/careers",
      "/contact",
      "/privacy.html",
      "/data-deletion.html",
    ]) {
      assert.ok(await page.locator('footer a[href="' + href + '"]').count(), "Missing " + href);
    }
    assert.equal(await page.locator("footer form").count(), 0);
    if (viewport.width === 390) {
      const toggle = page.locator("header button[aria-expanded]").first();
      await toggle.click();
      for (const href of ["/franchise", "/careers", "/contact"]) {
        assert.ok(await page.locator('header a[href="' + href + '"]:visible').count(), href);
      }
      await toggle.click();
      assert.ok(await page.locator('nav a[href="/help"]:visible').count());
    }
    for (const route of ["/careers", "/franchise"]) {
      await page.goto(origin + route);
      await page.waitForFunction(() => document.documentElement.lang === "fr-CA");
      const form = page.locator("main form").filter({ has: page.locator("#inquiry-name") });
      const prepareDraft = form.locator("button[type=submit]");
      const emailLink = form.locator("a[href^='mailto:']");
      await prepareDraft.focus();
      await page.keyboard.press("Enter");
      assert.equal(await emailLink.count(), 0);
      await form.locator("#inquiry-name").fill("Test local & Québec");
      await form.locator("#inquiry-email").fill("test+local@example.invalid");
      if (route === "/careers") await form.locator("#inquiry-role").selectOption({ index: 1 });
      else {
        await form.locator("#inquiry-city").fill("Montréal");
        await form.locator("#inquiry-message").fill("Ligne 1\nA & B");
      }
      await prepareDraft.focus();
      await page.keyboard.press("Enter");
      await emailLink.waitFor();
      await page.waitForFunction(() =>
        document.activeElement?.getAttribute("href")?.startsWith("mailto:"),
      );
      const prepared = new URL(await emailLink.getAttribute("href"));
      assert.equal(prepared.pathname, "nutrishake.ca@gmail.com");
      assert.ok(prepared.searchParams.get("body").includes("Test local & Québec"));
      assert.ok(prepared.searchParams.get("body").includes("test+local@example.invalid"));
      if (route === "/franchise") assert.ok(prepared.searchParams.get("body").includes("A & B"));
      await form.locator("#inquiry-name").fill("Correction");
      assert.equal(await emailLink.count(), 0);
      assert.equal(await form.locator("#inquiry-email").inputValue(), "test+local@example.invalid");
    }
    await page.goto(origin + "/connect");
    assert.equal(await page.locator("main form").count(), 0);
    assert.ok(await page.locator('main a[href="/offers"]').count());
    assert.doesNotMatch(await page.locator("main").innerText(), /\b(null|undefined|NaN)\b/i);
    await page.goto(origin + "/locations");
    const shoppingCentres = page.getByRole("region", { name: "Centres commerciaux" });
    await shoppingCentres.waitFor();
    assert.equal(await shoppingCentres.locator("li").count(), 67);
    assert.ok((await shoppingCentres.innerText()).includes("5 autres emplacements à confirmer."));
    assert.equal(
      await shoppingCentres.getByRole("heading", { name: "Centre Eaton de Montréal" }).count(),
      1,
    );
    assert.equal(await shoppingCentres.getByRole("link").count(), 0);
    console.log("Verified the public shopping centre directory at width " + viewport.width);
    for (const [slug, uber, door] of [
      ["ndg", "WPKg3anaWiehMNhYpS4Y-Q", 1],
      ["saint-leonard", "jApp7hZnWqeo5n_bcHCV2g", 0],
    ]) {
      await page.goto(origin + "/locations/" + slug);
      await page.waitForFunction(() => document.documentElement.lang === "fr-CA");
      assert.ok((await page.locator("main [data-weekly-hours]").innerText()).includes("11 h"));
      assert.equal(
        await page.locator('main a[href*="ubereats.com"][href$="' + uber + '"]').count(),
        1,
      );
      assert.equal(await page.locator('main a[href*="doordash.com"]').count(), door);
      if (!door) assert.equal(await page.locator('footer a[href*="doordash.com"]').count(), 0);
    }
    await page.evaluate(() =>
      localStorage.setItem(
        "ppp.session.v1",
        JSON.stringify({
          selectedLocationId: "loc-saint-leonard",
          preferredLanguage: "es",
          lang: "es",
        }),
      ),
    );
    await page.goto(origin + "/contact");
    await page.waitForFunction(() => document.documentElement.lang === "es");
    const contact = page.locator("main");
    const saintLeonard = contact.getByRole("button", { name: "Saint-Léonard", exact: true });
    const ndg = contact.getByRole("button", { name: "Notre-Dame-de-Grâce", exact: true });
    assert.equal(await saintLeonard.getAttribute("aria-pressed"), "true");
    assert.ok((await contact.innerText()).includes("5839 Rue Jean-Talon E"));
    await ndg.click();
    assert.equal(await ndg.getAttribute("aria-pressed"), "true");
    assert.equal(await saintLeonard.getAttribute("aria-pressed"), "false");
    assert.ok((await contact.innerText()).includes("6280"));
    assert.equal(
      await page.evaluate(
        () => JSON.parse(localStorage.getItem("ppp.session.v1")).selectedLocationId,
      ),
      "loc-saint-leonard",
    );
    console.log("Verified saved storefront and local contact selection at width " + viewport.width);

    if (viewport.width === 390) {
      for (const [slug, address] of [
        ["ndg", "6280"],
        ["saint-leonard", "5839"],
      ]) {
        const path = "/locations/" + slug;
        await page.goto(origin + path);
        await page.waitForFunction(() => document.documentElement.lang === "es");
        await page.locator('nav button[aria-haspopup="dialog"]').click();
        const options = page.getByRole("dialog", { name: "Order your way" });
        await options.waitFor();
        assert.equal(new URL(page.url()).pathname, path);
        assert.ok((await options.innerText()).includes(address));
        assert.equal(
          await options.getByRole("button", { name: /Order direct with Nutrition Shake/ }).count(),
          0,
        );
        assert.equal(await options.locator('a[href*="ubereats.com"]').count(), 1);
        assert.equal(
          await page.evaluate(
            () => JSON.parse(localStorage.getItem("ppp.session.v1")).selectedLocationId,
          ),
          "loc-saint-leonard",
        );
        await options.getByRole("button", { name: "Close" }).click();
        await options.waitFor({ state: "hidden" });
      }
      console.log("Verified mobile order options for both storefronts without changing selection");
    }
    for (const [locationId, slug, address] of [
      ["loc-saint-leonard", "saint-leonard", "5839"],
      ["loc-ndg-somerled", "ndg", "6280"],
    ]) {
      await page.evaluate((id) => {
        const saved = JSON.parse(localStorage.getItem("ppp.session.v1"));
        localStorage.setItem(
          "ppp.session.v1",
          JSON.stringify({ ...saved, selectedLocationId: id }),
        );
      }, locationId);
      for (const route of ["/order", "/checkout"]) {
        await page.goto(origin + route);
        const unavailable = page.locator("main[data-direct-unavailable]");
        await unavailable.waitFor();
        await page.waitForFunction(() => document.documentElement.lang === "es");
        await unavailable.locator('a[href="/locations/' + slug + '"]').waitFor();
        assert.ok((await unavailable.innerText()).includes(address));
        assert.equal(await unavailable.getByRole("button").count(), 0);
        assert.equal(
          await page.evaluate(
            () => JSON.parse(localStorage.getItem("ppp.session.v1")).selectedLocationId,
          ),
          locationId,
        );
      }
    }
    console.log(
      "Verified keyboard access, draft forms, storefront links and disabled checkout at width " +
        viewport.width,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
