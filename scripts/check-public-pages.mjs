import assert from "node:assert/strict";

const origin = "http://127.0.0.1:3721";
const publicOrigin = "https://nutrishake.ca";

async function read(path) {
  const response = await fetch(origin + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, path + " returned " + response.status);
  return response;
}

const health = await (await read("/healthz")).json();
assert.equal(health.service, "nutrishake");
assert.equal(health.status, "ok");
assert.match(health.commit, /^[a-f0-9]{40}$/);
if (process.env.GITHUB_SHA) assert.equal(health.commit, process.env.GITHUB_SHA);

const robots = await (await read("/robots.txt")).text();
assert.ok(
  robots.includes(publicOrigin + "/sitemap.xml"),
  "robots.txt must point to the canonical sitemap",
);

const xml = await (await read("/sitemap.xml")).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, text]) => {
  const url = new URL(text);
  assert.equal(url.origin, publicOrigin);
  return url.pathname;
});
assert.equal(paths.length, new Set(paths).size, "duplicate sitemap entries");
const required = [
  "/",
  "/menu",
  "/order",
  "/locations",
  "/locations/ndg",
  "/locations/saint-leonard",
  "/contact",
  "/careers",
  "/privacy.html",
  "/data-deletion.html",
];
for (const path of required) assert.ok(paths.includes(path), "sitemap missing " + path);
for (const path of paths) {
  const response = await read(path);
  assert.match(response.headers.get("content-type") ?? "", /text\/html/, path);
  const html = await response.text();
  assert.match(html, /<title[^>]*>[^<]+<\/title>/i, path + " missing title");
  if (required.includes(path)) {
    const linkTags = html.match(/<link\b[^>]+>/gi) ?? [];
    const canonical = linkTags.find((tag) => /\brel="canonical"/i.test(tag));
    assert.ok(
      canonical?.includes('href="' + publicOrigin + path + '"'),
      path + " missing canonical URL",
    );
  }
}
console.log(
  "Verified release " +
    health.commit +
    ", robots.txt and " +
    paths.length +
    " public sitemap pages. Checked canonical URLs for " +
    required.length +
    " customer routes.",
);

for (const path of ["/order", "/checkout"]) {
  const html = await (await read(path)).text();
  assert.match(html, /data-direct-unavailable="true"/, path);
  assert.doesNotMatch(html, /Choose NDG|Choisir NDG|Elegir NDG/, path);
  assert.match(html, /href="\/locations\/ndg"/, path);
}

const mobileCatalogue = await (await read("/api/mobile/v1/catalog")).json();
assert.ok(mobileCatalogue.items.length > 0, "mobile browse catalogue remains available");
for (const flag of ["onlineOrdering", "card", "interac"]) {
  assert.equal(mobileCatalogue.checkout[flag], false, flag);
}
console.log("Verified read-only order pages and mobile checkout flags.");

const privacyHtml = await (await read("/privacy.html")).text();
const dataRequestsHtml = await (await read("/data-deletion.html")).text();
assert.match(privacyHtml, /Nutrition Shake/);
assert.doesNotMatch(privacyHtml, /MontrealHub|30 days|6 years/i);
assert.match(dataRequestsHtml, /Nutrition Shake/);
assert.doesNotMatch(dataRequestsHtml, /MontrealHub|within 30 days|up to 6 years/i);

const careersHtml = await (await read("/careers")).text();
assert.match(careersHtml, /not confirmed vacancies/i);
assert.match(careersHtml, /nothing is sent|does not send anything/i);

const franchiseHtml = await (await read("/franchise")).text();
assert.match(franchiseHtml, /name="robots" content="noindex,follow"/i);
assert.match(franchiseHtml, /preliminary inquiries only/i);
assert.doesNotMatch(franchiseHtml, /proven kitchen model|loyal customer base/i);
assert.match(
  franchiseHtml,
  /No franchise territories, availability, investment costs, fees, financial projections, operating guarantees or contract terms are published here/i,
);

assert.deepEqual(await (await read("/.well-known/assetlinks.json")).json(), []);
console.log("Verified privacy and data deletion pages and absence of unapproved Android links.");

const homepage = await (await read("/")).text();
const homepageSchemaMatch = homepage.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
);
assert.ok(homepageSchemaMatch, "homepage missing JSON-LD");
const homepageSchema = JSON.parse(homepageSchemaMatch[1]);
const homepageRestaurants =
  homepageSchema["@graph"]?.filter((node) => node["@type"] === "Restaurant") ?? [];
assert.equal(
  homepageRestaurants.length,
  2,
  "homepage schema must describe the two configured kitchens",
);
const schemaAddresses = homepageRestaurants.map((restaurant) => restaurant.address.streetAddress);
assert.ok(schemaAddresses.some((address) => /6280.*Somerled/i.test(address)));
assert.ok(schemaAddresses.some((address) => /5839.*Jean-Talon/i.test(address)));
assert.doesNotMatch(JSON.stringify(homepageSchema), /Hochelaga/i);
console.log("Verified homepage JSON-LD for NDG and Saint-Léonard only.");

const menu = await (await read("/menu")).text();
const productPhotos = new Set(
  [...menu.matchAll(/\/menu\/clover\/([A-Z0-9]{13})-(?:400|1200)\.webp/g)].map((m) => m[1]),
);
assert.equal(productPhotos.size, 10, "Expected ten distinct product photos on the menu");
for (const id of productPhotos) {
  for (const size of [400, 1200]) {
    const response = await read("/menu/clover/" + id + "-" + size + ".webp");
    assert.match(response.headers.get("content-type") ?? "", /^image\/webp/);
    const image = Buffer.from(await response.arrayBuffer());
    assert.equal(image.toString("ascii", 0, 4), "RIFF");
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
  }
}
console.log("Verified 10 distinct menu photos and both WebP assets for each product.");
