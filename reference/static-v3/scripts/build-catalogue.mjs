// Convertit « Catalogue produits maître v3.md » (Drive) en data/catalogue.json.
// Usage: node scripts/build-catalogue.mjs <chemin-du-catalogue.md>
// Aucun prix n'est calculé ni inventé : tout est lu tel quel dans les fiches.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const src = process.argv[2];
if (!src) { console.error('Usage: node scripts/build-catalogue.mjs <catalogue.md>'); process.exit(1); }

const raw = readFileSync(src, 'utf8')
  .replace(/\\([#*_~\-\[\]{}()])/g, '$1'); // dé-échappement Markdown de l'export Drive

const money = (s) => {
  const m = /([\d\s]+),(\d{2})\s*\$/.exec(s ?? '');
  return m ? Number(m[1].replace(/\s/g, '') + '.' + m[2]) : null;
};
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const items = [];
let cur = null;
for (const line of raw.split('\n')) {
  const h = /^### (.+?)\s*$/.exec(line);
  if (h) { cur = { name: h[1].trim(), fields: {} }; items.push(cur); continue; }
  if (/^## /.test(line)) { cur = null; continue; }
  const f = /^- \*\*(.+?)\s*:\*\*\s*(.*?)\s*$/.exec(line);
  if (f && cur) cur.fields[f[1]] = f[2];
}

const seen = new Map();
const out = items.map((it) => {
  const f = it.fields;
  let id = slug(it.name);
  const n = (seen.get(id) ?? 0) + 1; seen.set(id, n);
  if (n > 1) id += '-' + n;
  const formats = (f['Formats (affiche → plateforme)'] ?? '')
    .split('·').map((x) => x.trim()).filter(Boolean).map((x) => {
      const m = /^(.+?)\s*:\s*(.+?)\s*→\s*(.+)$/.exec(x);
      return m ? { label: m[1], pickup: money(m[2]), delivery: money(m[3]) } : { label: x, pickup: null, delivery: null };
    });
  return {
    id,
    name: it.name,
    category: f['Catégorie'],
    price_pickup: money(f['Prix en succursale (ramassage seulement)']),
    price_delivery: money(f['Prix plateforme (DoorDash / Uber)']),
    formats,
    description: f['Description'] ?? '',
  };
});

const bad = out.filter((o) => !o.category || o.price_pickup == null || o.price_delivery == null);
if (bad.length) { console.error('Fiches incomplètes:', bad.map((b) => b.name)); process.exit(2); }

const here = dirname(fileURLToPath(import.meta.url));
writeFileSync(join(here, '..', 'data', 'catalogue.json'),
  JSON.stringify({ source: 'Catalogue produits maître v3 (2026-10-23)', count: out.length, items: out }, null, 1) + '\n');
console.log(`OK — ${out.length} fiches écrites dans data/catalogue.json`);
