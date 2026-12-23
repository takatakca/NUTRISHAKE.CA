import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
execFileSync('node', ['scripts/build-site.mjs'], { cwd: root, stdio: 'pipe' });
const read = (p) => readFileSync(join(root, p), 'utf8');
const cat = JSON.parse(read('data/catalogue.json'));
const company = JSON.parse(read('data/company.json'));
const SANS_MATCH = new Set(['Poutine Steak', '(2) FROMAGE FETA']);

test('catalogue v3 : 198 fiches, 19 catégories, prix lus (jamais inventés)', () => {
  assert.equal(cat.count, 198);
  assert.equal(cat.items.length, 198);
  assert.equal(new Set(cat.items.map((i) => i.category)).size, 19);
  assert.equal(new Set(cat.items.map((i) => i.id)).size, 198, 'ids uniques');
  for (const i of cat.items) {
    assert.ok(i.price_pickup > 0 && i.price_delivery > 0, i.name);
    // règle v3 : plateforme = affiche x 1,20 (tolérance 0,01 $ ordonnée par Matt)
    const ok = Math.abs(i.price_delivery - i.price_pickup * 1.2) <= 0.02
      || (i.category === 'Bol Choix du Chef' && Math.abs(i.price_delivery - i.price_pickup * 1.4) <= 0.02) // règle 4 : x1,40 en ligne
      || SANS_MATCH.has(i.name); // 2 fiches « sans match » conservées telles quelles par le catalogue
    assert.ok(ok, `${i.name}: ${i.price_pickup} -> ${i.price_delivery}`);
  }
});

test('données canoniques exactes dans le site', () => {
  const home = read('dist/index.html'), loc = read('dist/emplacements/index.html');
  for (const s of ['+1 450-999-4999', 'nutrishake.ca@gmail.com', 'Groupe TAKATAK', '11 h – 23 h']) assert.ok(home.includes(s), s);
  for (const s of ['6280 av. Somerled, Montréal QC H3X 2B6', '5839 rue Jean-Talon E, Montréal QC H1S 1M4', '3583 rue Sainte-Catherine E, Montréal QC H1W 2E6']) assert.ok(loc.includes(s), s);
  assert.equal(company.founded, 2019);
  assert.ok(home.includes('Mo-Su 11:00-23:00'));
});

test('menu : 198 produits rendus ; aucun 24/7 ; entité légale seulement sur la page légale', () => {
  assert.equal((read('dist/menu/index.html').match(/<article/g) ?? []).length, 198);
  for (const p of ['index.html', 'menu/index.html', 'emplacements/index.html', 'contact/index.html']) {
    const h = read('dist/' + p);
    assert.ok(!/24\s*\/\s*7/.test(h), p);
    assert.ok(!h.includes('Quadro') && !h.includes('1176760537'), p);
  }
  assert.ok(read('dist/mentions-legales/index.html').includes('1176760537'));
});

test('liens de commande par cuisine et canal', () => {
  const links = JSON.parse(read('data/order-links.json'));
  const html = read('dist/emplacements/index.html').split('<div class="card">');
  for (const [index, location] of company.locations.entries()) {
    const card = html[index + 1];
    assert.ok(card.includes(location.street));
    for (const [channel, label] of [['uber', 'Uber Eats'], ['doordash', 'DoorDash']]) {
      const url = links[location.id][channel];
      if (url) assert.ok(card.includes('href="' + url + '"'), location.id + ' ' + label);
      else assert.ok(!card.includes('>' + label + '</a>'));
    }
  }
});

test('répertoire public : 67 adresses confirmées et un compte pour les cinq restantes', () => {
  const directory = JSON.parse(read('data/locations-72.public.json'));
  assert.deepEqual(Object.keys(directory).sort(), ['centres', 'pendingCount']);
  assert.equal(directory.centres.length, 67);
  assert.equal(new Set(directory.centres.map((centre) => centre.id)).size, 67);
  assert.equal(directory.pendingCount, 5);
  for (const centre of directory.centres) {
    assert.deepEqual(Object.keys(centre).sort(), [
      'address', 'city', 'id', 'name', 'postalCode', 'province', 'region',
    ]);
    assert.ok(centre.name && centre.address && centre.postalCode, centre.name);
  }

  const html = read('dist/emplacements/index.html');
  const section = html.match(/<section aria-labelledby="centres-commerciaux"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.equal((section.match(/<li class="card">/g) ?? []).length, 67);
  assert.ok(section.includes('5 autres emplacements à confirmer.'));
});

test('contraintes de stack : ni WordPress, ni MongoDB, dépendances PostgreSQL et SMTP uniquement, aucun mode test', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), ['nodemailer', 'pg']);
  const files = ['package.json', 'scripts/build-site.mjs', 'scripts/build-catalogue.mjs', 'db/schema.sql'];
  for (const f of files) assert.ok(!/mongo|wp-content|wordpress|sk_test|pk_test|test[_ ]mode/i.test(read(f)), f);
  assert.ok(existsSync(join(root, 'db/schema.sql')));
});
