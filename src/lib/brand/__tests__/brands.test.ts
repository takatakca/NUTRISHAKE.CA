import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  KITCHENS,
  brandDishIds,
  brandPhone,
  defaultKitchen,
  formatTime,
  isPreviewHost,
  listKitchens,
  liveLinks,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
} from "@/config/brands";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import { brandSeo, factualAbout, itemForClover, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

import verifiedLinks from "../../../../reference/static-v3/data/order-links.json";

const brand = BRANDS[0]!;

describe("Nutrition Shake is the only brand of this site", () => {
  it("is the default brand, on nutrishake.ca", () => {
    expect(BRANDS.length).toBe(1);
    expect(DEFAULT_BRAND_ID).toBe("nutrishake");
    expect(brand.domain).toBe("nutrishake.ca");
    expect(brand.name).toBe("Nutrition Shake");
  });

  it("gives the brand real dishes, each with a Clover slot and a real photo", () => {
    const ids = brandDishIds(brand);
    expect(ids.length).toBeGreaterThanOrEqual(10);
    for (const id of [...ids, ...brand.heroItems]) {
      expect(itemForClover(id), id).not.toBeNull();
      expect(cloverPhotoIds.includes(id), `${id} photo`).toBe(true);
    }
  });

  it("serves two kitchens only: NDG 6280 Somerled and Saint-Léonard 5839 Jean-Talon E", () => {
    expect(Object.keys(KITCHENS).sort()).toEqual(["ndg", "st-leonard"]);
    expect(KITCHENS.ndg.street).toBe("6280 Av Somerled");
    expect(KITCHENS["st-leonard"].street).toBe("5839 Rue Jean-Talon E");
    expect(listKitchens(brand)).toEqual(["ndg", "st-leonard"]);
    expect(defaultKitchen(brand)).toBe("ndg");
  });

  it("opens 11:00–23:00 every day in both kitchens (16:00–03:00 is PPP NDG only)", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
    const never =
      /24\s*h\b|24\s*\/\s*7|24-7|24 heures|24 hours|jour et nuit|day and night|\b16 h|\b3 h\b|03:00/i;
    const text = [
      llmsTxt(brand),
      JSON.stringify(brandSeo(brand)),
      JSON.stringify(brandJsonLd(brand)),
    ].join(" ");
    expect(never.test(text)).toBe(false);
  });

  it("uses the group phone 450-999-4999 and the word « breuvage », never « boisson »", () => {
    expect(brandPhone(brand).e164).toBe("+14509994999");
    expect(JSON.stringify(brand)).not.toMatch(/boisson/i);
    expect(llmsTxt(brand)).not.toMatch(/boisson/i);
  });

  it("keeps no trace of another brand: no PPP, O'Crêpe (6284), Hochelaga, Po Poulet", () => {
    const text = [JSON.stringify(BRANDS), llmsTxt(brand), JSON.stringify(brandJsonLd(brand))].join(
      " ",
    );
    expect(text).not.toMatch(
      /\bPPP\b|ppp[a-z]*\.com|O['’]Cr[eê]pe|6284|Hochelaga|Po ?Poulet|27982486/i,
    );
  });

  it("gives the same address in the page facts, llms.txt and schema.org", () => {
    const about = factualAbout(brand, "fr");
    const llms = llmsTxt(brand);
    const ld = JSON.stringify(brandJsonLd(brand));
    for (const k of brand.kitchens.map((x) => KITCHENS[x.kitchen])) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
  });

  it("does not publish per-kitchen menu prices in the shared Restaurant schema", () => {
    const schema = brandJsonLd(brand);
    const menu = schema["@graph"].find((node) => node["@type"] === "Menu");

    expect(menu).toBeDefined();
    expect(JSON.stringify(menu)).not.toContain('"offers"');
  });

  it("puts Clover ordering first for NDG in llms.txt", () => {
    const llms = llmsTxt(brand);
    expect(llms).toContain("https://www.clover.com/online-ordering/6280");
    expect(llms.indexOf("clover.com")).toBeLessThan(llms.indexOf("ubereats.com"));
  });
});

describe("domain → brand", () => {
  it("resolves nutrishake.ca, its www and subdomains", () => {
    expect(resolveBrandId("nutrishake.ca")).toBe("nutrishake");
    expect(resolveBrandId("www.NUTRISHAKE.ca:443")).toBe("nutrishake");
    expect(resolveBrandId("nutrishake.localhost:3000")).toBe("nutrishake");
  });

  it("reads preview hosts and falls back to Nutrition Shake for any other host", () => {
    expect(isPreviewHost("nutrishake-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("nutrishake.ca")).toBe(false);
    expect(resolveBrandId("")).toBe("nutrishake");
    expect(resolveBrandId("evil.example.com")).toBe("nutrishake");
    expect(resolveBrandId("nutrishake.ca.evil.example.com")).toBe("nutrishake");
  });
});

describe("links and facts", () => {
  it("matches the verified storefronts by kitchen, with unavailable stores hidden", () => {
    for (const [kitchen, source] of [
      ["ndg", verifiedLinks.ndg],
      ["st-leonard", verifiedLinks["saint-leonard"]],
    ] as const) {
      const actual = liveLinks(brand, kitchen).map((link) => orderLinkUrl(link, "fr"));
      const expected = [source.uber, source.doordash].filter(Boolean);
      expect(actual.sort(), kitchen).toEqual(expected.sort());
    }
  });

  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    const saintLeonard = brand.kitchens.find((k) => k.kitchen === "st-leonard");
    const uber = saintLeonard?.orderLinks.find((link) => link.platform === "ubereats");
    expect(uber && orderLinkUrl(uber, "fr")).toBe(
      "https://www.ubereats.com/ca-fr/store/nutri-shake-saint-leonard/jApp7hZnWqeo5n_bcHCV2g",
    );
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("11:00", "fr")).toBe("11 h");
    expect(formatTime("23:00", "fr")).toBe("23 h");
    expect(formatTime("23:00", "en")).toBe("11:00 PM");
  });
});
