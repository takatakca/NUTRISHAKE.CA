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

for (const path of ["/privacy.html", "/data-deletion.html"]) {
  const page = await read(path);
  assert.match(await page.text(), /Nutrition Shake/);
}
assert.deepEqual(await (await read("/.well-known/assetlinks.json")).json(), []);
console.log("Verified privacy and data deletion pages and absence of unapproved Android links.");
