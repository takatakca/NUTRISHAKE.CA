// Génère le site statique dans dist/ à partir de data/*.json. Aucune dépendance.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const J = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const company = J('data/company.json');
const catalogue = J('data/catalogue.json');
const orderLinks = J('data/order-links.json');

// Pages où le snippet « appel en cours » est obligatoire (aucune pour l'instant : site sans connexion/paiement).
const SENSITIVE_PAGES = new Set(['connexion', 'paiement', 'confirmation-commande']);
const snippetPath = join(root, 'snippets', 'appel-en-cours.html');
const fraudSnippet = existsSync(snippetPath) ? readFileSync(snippetPath, 'utf8') : '';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (n) => n.toFixed(2).replace('.', ',') + ' $';
const addr = (l) => `${l.street}, ${l.city} ${l.region} ${l.postal}`;
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const css = `:root{--y:#ffd21f;--k:#141414;--g:#2f7d32;--bg:#fffdf5}*{box-sizing:border-box}body{margin:0;font:16px/1.55 system-ui,sans-serif;color:var(--k);background:var(--bg)}
a{color:var(--g)}header,footer{background:var(--k);color:#fff;padding:1rem}header a,footer a{color:var(--y);text-decoration:none;margin-right:1rem}
.brand{font-weight:800;font-size:1.3rem;color:#fff}main{max-width:62rem;margin:auto;padding:1rem}.hero{background:var(--y);padding:2rem 1rem;border-radius:.75rem}
.hero h1{margin:0 0 .5rem;font-size:2rem}.btn{display:inline-block;background:var(--k);color:#fff;padding:.7rem 1.1rem;border-radius:.5rem;text-decoration:none;font-weight:700;margin:.25rem .5rem .25rem 0}
.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))}.card{background:#fff;border:1px solid #e6dfb8;border-radius:.6rem;padding:1rem}
.card h3{margin:.1rem 0 .4rem;font-size:1.05rem}.price{font-weight:700}.muted{color:#555;font-size:.9rem}.fmt{margin:.3rem 0 0;padding-left:1.1rem;font-size:.9rem}
nav.cats{display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0}nav.cats a{border:1px solid var(--k);border-radius:99px;padding:.25rem .7rem;text-decoration:none;color:var(--k);font-size:.9rem}
body{padding-bottom:5rem}#site-help{position:fixed;bottom:max(1rem,env(safe-area-inset-bottom));right:1rem;background:#141414;color:white;border:2px solid #ffd21f;border-radius:2rem;padding:.65rem 1rem;z-index:10} @media(max-width:600px){body{padding-bottom:0}main,footer{padding-right:1rem}#site-help{position:fixed;display:inline-flex;align-items:center;justify-content:center;right:.5rem;bottom:max(.5rem,env(safe-area-inset-bottom));max-width:calc(100vw - 1rem);min-height:44px}body{padding-bottom:5rem}html{scroll-padding-bottom:5rem}#site-help[data-obstructed="true"]{visibility:hidden;pointer-events:none}} :focus-visible{outline:3px solid var(--g);outline-offset:2px}`;

const nav = [['/', 'Accueil'], ['/menu/', 'Menu'], ['/emplacements/', 'Emplacements'], ['/contact/', 'Contact']];

function layout({ path, title, desc, body, extraHead = '', page = '' }) {
  const fraud = SENSITIVE_PAGES.has(page) ? fraudSnippet : '';
  return `<!doctype html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://${company.domain}${path}"><meta name="robots" content="index,follow">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
<style>${css}</style>${extraHead}<script defer src="/site-controls.js"></script><script defer src="/signup.js"></script><script defer src="/privacy.js"></script><script defer src="/menu-search.js"></script><script defer src="/product-options.js"></script></head><body>
<a href="#contenu" style="position:absolute;left:-999px">Aller au contenu</a>
<header><a class="brand" href="/">${esc(company.brand)}</a><nav aria-label="Navigation">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav><label>Langue / Language / Idioma <select id="site-language"><option value="fr">FR</option><option value="en">EN</option><option value="es">ES</option></select></label></header>
${fraud}<main id="contenu">${body}</main>
<footer><p>${esc(company.brand)} · ${esc(company.public_name)} · <a href="tel:${company.phone_tel}">${esc(company.phone)}</a> · <a href="mailto:${company.email}">${esc(company.email)}</a></p>
<p>${esc(company.hours.label)} · <a href="/mentions-legales/">Mentions légales</a></p><p style="text-align:right"><a id="site-help" href="/contact/">Besoin d’aide ?</a></p><p><a href="/confidentialite/">Confidentialité / Privacy / Privacidad</a></p><details id="privacy-controls"><summary data-privacy="0">Préférences de confidentialité</summary><p data-privacy="1">Les fonctions essentielles restent actives. Les témoins facultatifs sont désactivés par défaut.</p><button type="button" data-choice="granted" data-privacy="2">Accepter les témoins facultatifs</button> <button type="button" data-choice="denied" data-privacy="3">Refuser / retirer le consentement</button><p role="status"></p></details></footer><dialog id="signup-dialog" aria-labelledby="signup-title"><h2 id="signup-title" data-signup="0">Inscription</h2><form id="signup-form"><label><span data-signup="1">Courriel</span> <input name="email" type="email" required maxlength="254" autocomplete="email"></label><p><a href="/confidentialite/">Confidentialité / Privacy / Privacidad</a></p><button data-signup="2">Continuer</button></form><button id="signup-close" data-signup="3">Fermer</button><p id="signup-status" role="status"></p></dialog></body></html>`;
}

const jsonLd = () => `<script type="application/ld+json">${JSON.stringify(company.locations.map((l) => ({
  '@context': 'https://schema.org', '@type': 'Restaurant', name: company.brand, url: `https://${company.domain}/`,
  telephone: company.phone, email: company.email, foundingDate: String(company.founded),
  parentOrganization: { '@type': 'Organization', name: company.public_name },
  openingHours: company.hours.schema,
  address: { '@type': 'PostalAddress', streetAddress: l.street, addressLocality: l.city, addressRegion: l.region, postalCode: l.postal, addressCountry: 'CA' },
})))}</script>`;

function orderBlock(l) {
  const links = orderLinks[l.id] ?? {};
  const b = [];
  if (links.doordash) b.push(`<a class="btn" href="${esc(links.doordash)}" rel="noopener">DoorDash</a>`);
  if (links.uber) b.push(`<a class="btn" href="${esc(links.uber)}" rel="noopener">Uber Eats</a>`);
  b.push(`<a class="btn" href="tel:${company.phone_tel}">Appeler ${esc(company.phone)}</a>`);
  return b.join('');
}

const pages = {};

pages['/'] = layout({
  path: '/', page: 'accueil',
  title: `${company.brand} — Restaurant santé à Montréal | ${company.public_name}`,
  desc: `${company.brand} : 3 emplacements à Montréal (NDG, Saint-Léonard, Hochelaga). Ouvert ${company.hours.label}.`,
  extraHead: jsonLd(),
  body: `<section class="hero"><h1>${esc(company.brand)}</h1><p>${esc(company.public_name)} · ${company.locations.length} emplacements à Montréal · ${esc(company.hours.label)}</p>
<a class="btn" href="/menu/">Voir le menu</a><a class="btn" href="tel:${company.phone_tel}">${esc(company.phone)}</a></section>
<h2>Nos emplacements</h2><div class="grid">${company.locations.map((l) => `<div class="card"><h3>${esc(l.name)}</h3><p>${esc(addr(l))}</p><p class="muted">${esc(company.hours.label)}</p>${orderBlock(l)}</div>`).join('')}</div>`,
});

const cats = [...new Set(catalogue.items.map((i) => i.category))];
const itemCard = (i) => `<article class="card" id="${esc(i.id)}"><h3>${esc(i.name)}</h3><p>${esc(i.description)}</p>
<p class="price">${i.formats.length ? 'Prix de base : ' : ''}Ramassage ${fmt(i.price_pickup)} · Livraison ${fmt(i.price_delivery)}</p>
${i.formats.length ? `<ul class="fmt">${i.formats.map((f) => `<li>${esc(f.label)} : ${f.pickup != null ? fmt(f.pickup) : '—'} ramassage · ${f.delivery != null ? fmt(f.delivery) : '—'} livraison</li>`).join('')}</ul><details class="product-options"><summary data-option-label>Choisir un format</summary><label><span data-format-label>Format</span> <select class="product-format"><option value="">—</option>${i.formats.filter(f=>f.pickup!=null&&f.delivery!=null).map(f=>`<option value="${esc(f.label)}" data-pickup="${esc(fmt(f.pickup))}" data-delivery="${esc(fmt(f.delivery))}">${esc(f.label)}</option>`).join('')}</select></label><p class="format-preview" role="status"></p><p data-preview-note>Estimation du format seulement, aucune commande envoyée.</p></details>` : ''}</article>`;

pages['/menu/'] = layout({
  path: '/menu/', page: 'menu',
  title: `Menu — ${company.brand} | ${company.public_name}`,
  desc: `Menu complet de ${company.brand} : ${catalogue.count} produits. Prix en succursale (ramassage) et prix livraison.`,
  body: `<h1>Menu</h1><label for="menu-search" id="menu-search-label">Rechercher un produit</label> <input id="menu-search" type="search" autocomplete="off"><label><input id="menu-favorites-only" type="checkbox"> <span id="menu-favorites-label">Mes favoris</span></label><p id="menu-search-count" role="status"></p><p class="muted">Prix en succursale : ramassage seulement. Prix livraison : plateforme de livraison.</p>
<nav class="cats" aria-label="Catégories">${cats.map((c) => `<a href="#${slug(c)}">${esc(c)}</a>`).join('')}</nav>
${cats.map((c) => `<section id="${slug(c)}"><h2>${esc(c)}</h2><div class="grid">${catalogue.items.filter((i) => i.category === c).map(itemCard).join('')}</div></section>`).join('')}`,
});

pages['/emplacements/'] = layout({
  path: '/emplacements/', page: 'emplacements',
  title: `Emplacements — ${company.brand}`, desc: `Adresses et heures des restaurants ${company.brand} à Montréal.`,
  extraHead: jsonLd(),
  body: `<h1>Emplacements</h1><div class="grid">${company.locations.map((l) => `<div class="card"><h2>${esc(l.name)}</h2><address>${esc(addr(l))}</address><p>${esc(company.hours.label)}</p><p><a href="tel:${company.phone_tel}">${esc(company.phone)}</a></p>${orderBlock(l)}</div>`).join('')}</div>`,
});

pages['/contact/'] = layout({
  path: '/contact/', page: 'contact',
  title: `Contact — ${company.brand}`, desc: `Joindre ${company.brand} par téléphone ou courriel.`,
  body: `<h1>Contact</h1><p>Téléphone (tous les restaurants) : <a href="tel:${company.phone_tel}">${esc(company.phone)}</a></p>
<p>Courriel : <a href="mailto:${company.email}">${esc(company.email)}</a></p><p>${esc(company.hours.label)}</p>`,
});

pages['/mentions-legales/'] = layout({
  path: '/mentions-legales/', page: 'mentions-legales',
  title: `Mentions légales — ${company.brand}`, desc: `Informations légales de ${company.brand}.`,
  body: `<h1>Mentions légales</h1><p>${esc(company.brand)} est exploité sous le nom public ${esc(company.public_name)}.</p>
<p>Entité légale : ${esc(company.legal.entity)} (NEQ ${esc(company.legal.neq)}).</p><p>Courriel : <a href="mailto:${company.email}">${esc(company.email)}</a> · Téléphone : ${esc(company.phone)}</p>`,
});

pages['/404.html'] = layout({
  path: '/404.html', page: '404', title: `Page introuvable — ${company.brand}`, desc: 'Page introuvable.',
  body: `<h1>Page introuvable</h1><p><a href="/">Retour à l'accueil</a> · <a href="/menu/">Menu</a></p>`,
});

pages['/connexion/']=layout({path:'/connexion/',page:'connexion',title:'Confirmation',desc:'Confirmation du courriel',body:'<h1 data-signup="6">Confirmer mon courriel</h1><button id="confirm-email" data-signup="6">Confirmer mon courriel</button><p id="confirm-status" role="status"></p>'});
pages['/confidentialite/']=layout({path:'/confidentialite/',title:'Confidentialité / Privacy / Privacidad',desc:'Protection des renseignements personnels',body:'<h1>Confidentialité / Privacy / Privacidad</h1><p>Responsable / Privacy officer / Responsable: Pierre Lévesque.</p><p>Courriel utilisé pour vérifier votre inscription et reconnaître votre session. Email used to verify registration and recognize your session. Correo utilizado para verificar el registro y reconocer la sesión.</p><p>Accès, rectification, suppression et retrait du consentement / Access, correction, deletion and withdrawal / Acceso, rectificación, supresión y retirada: <a href="mailto:nutrishake.ca@gmail.com">nutrishake.ca@gmail.com</a>.</p><p>Le choix de langue est enregistré localement. Language preference is stored locally. La preferencia de idioma se guarda localmente.</p><h2>Exercer vos droits / Exercise your rights / Ejercer sus derechos</h2><p>Adressez votre demande à Pierre Lévesque. Ne transmettez pas de pièce d’identité ni de données sensibles par courriel non sécurisé. / Contact Pierre Lévesque. Do not send identity documents or sensitive data by unsecured email. / Contacte a Pierre Lévesque. No envíe documentos de identidad ni datos sensibles por correo no seguro.</p><ul><li><a href="mailto:nutrishake.ca@gmail.com?subject=Demande%20Loi%2025%20-%20Acces">Accès / Access / Acceso</a></li><li><a href="mailto:nutrishake.ca@gmail.com?subject=Demande%20Loi%2025%20-%20Rectification">Rectification / Correction / Rectificación</a></li><li><a href="mailto:nutrishake.ca@gmail.com?subject=Demande%20Loi%2025%20-%20Suppression">Suppression / Deletion / Supresión</a></li><li><a href="mailto:nutrishake.ca@gmail.com?subject=Demande%20Loi%2025%20-%20Retrait">Retrait / Withdrawal / Retirada</a></li></ul>'});
rmSync(dist, { recursive: true, force: true });
for (const [p, html] of Object.entries(pages)) {
  const file = p.endsWith('.html') ? join(dist, p) : join(dist, p, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
writeFileSync(join(dist, 'site-controls.js'), "(()=>{const s=document.getElementById('site-language');if(!s)return;const dict={fr:['Accueil','Menu','Emplacements','Contact','Mentions légales','Besoin d’aide ?'],en:['Home','Menu','Locations','Contact','Legal notice','Need help?'],es:['Inicio','Menú','Ubicaciones','Contacto','Aviso legal','¿Necesitas ayuda?']};const translations=[[\"Voir le menu\",\"View menu\",\"Ver menú\"],[\"Nos emplacements\",\"Our locations\",\"Nuestras ubicaciones\"],[\"Prix de base : \",\"Base price: \",\"Precio base: \"],[\"Ramassage\",\"Pickup\",\"Recogida\"],[\"Livraison\",\"Delivery\",\"Entrega\"],[\" ramassage\",\" pickup\",\" recogida\"],[\" livraison\",\" delivery\",\" entrega\"],[\"Appeler \",\"Call \",\"Llamar \"],[\"Prix en succursale : ramassage seulement. Prix livraison : plateforme de livraison.\",\"In-store prices: pickup only. Delivery prices: delivery platform.\",\"Precios en tienda: solo recogida. Precios de entrega: plataforma de entrega.\"],[\"Téléphone (tous les restaurants) : \",\"Phone (all restaurants): \",\"Teléfono (todos los restaurantes): \"],[\"Courriel : \",\"Email: \",\"Correo electrónico: \"],[\"Page introuvable\",\"Page not found\",\"Página no encontrada\"],[\"Retour à l'accueil\",\"Back to home\",\"Volver al inicio\"],[\"Aller au contenu\",\"Skip to content\",\"Ir al contenido\"]];const originals=new WeakMap();function translateEssential(l){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(node.parentElement.closest('script,style,header,footer,#site-help'))continue;const original=originals.get(node)??node.nodeValue;originals.set(node,original);let value=original;if(l!=='fr'){for(const p of translations)value=value.split(p[0]).join(p[l==='en'?1:2]);}node.nodeValue=value;} }let saved;try{saved=localStorage.getItem('site-language')}catch{};function apply(l){if(!dict[l])l='fr';s.value=l;document.documentElement.lang=l;document.querySelectorAll('header nav a').forEach((a,i)=>a.textContent=dict[l][i]);const legal=document.querySelector('footer a[href=\"/mentions-legales/\"]');if(legal)legal.textContent=dict[l][4];document.getElementById('site-help').textContent=dict[l][5];translateEssential(l);}apply(saved||navigator.language.slice(0,2));const help=document.getElementById('site-help');function avoidOverlap(){if(!help)return;const r=help.getBoundingClientRect();const blocked=[...document.querySelectorAll('main a,main button,main input,main select,main textarea,footer a,footer button,footer summary')].some(a=>{if(a===help)return false;const b=a.getBoundingClientRect();return b.width>0&&b.height>0&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top});help.dataset.obstructed=String(blocked)}window.addEventListener('scroll',avoidOverlap,{passive:true});window.addEventListener('resize',avoidOverlap);s.addEventListener('change',()=>requestAnimationFrame(avoidOverlap));document.addEventListener('toggle',()=>requestAnimationFrame(avoidOverlap),true);avoidOverlap();s.addEventListener('change',()=>{try{localStorage.setItem('site-language',s.value)}catch{}apply(s.value)});})();");
writeFileSync(join(dist, 'signup.js'), "(()=>{const langs={fr:['Inscription','Courriel','Continuer','Fermer','Vérifiez votre courriel.','Service indisponible.','Confirmer mon courriel'],en:['Sign up','Email','Continue','Close','Check your email.','Service unavailable.','Confirm my email'],es:['Registro','Correo electrónico','Continuar','Cerrar','Revisa tu correo.','Servicio no disponible.','Confirmar mi correo']};const lang=()=>document.getElementById('site-language')?.value||'fr';const t=()=>langs[lang()]||langs.fr;const post=async(path,data)=>{const r=await fetch('/api/customers/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error('request');return r.json()};const dialog=document.getElementById('signup-dialog');const status=document.getElementById('signup-status');const form=document.getElementById('signup-form');function translate(){document.querySelectorAll('[data-signup]').forEach(el=>el.textContent=t()[Number(el.dataset.signup)]);}translate();document.getElementById('site-language')?.addEventListener('change',translate);form?.addEventListener('submit',async e=>{e.preventDefault();const button=form.querySelector('button');button.disabled=true;try{await post('register',{email:form.elements.email.value,locale:lang()});status.textContent=t()[4];}catch{status.textContent=t()[5]}finally{button.disabled=false}});document.getElementById('signup-close')?.addEventListener('click',()=>dialog.close());const confirm=document.getElementById('confirm-email');if(confirm){confirm.addEventListener('click',async()=>{const token=location.hash.slice(1);try{await post('verify',{token});try{localStorage.setItem('nutri-registered','1')}catch{}history.replaceState(null,'',location.pathname);location.replace('/');}catch{document.getElementById('confirm-status').textContent=t()[5]}});return;}fetch('/api/customers/session',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>{if(x.recognized===true){try{localStorage.setItem('nutri-registered','1')}catch{};return;}let known=false;try{known=localStorage.getItem('nutri-registered')==='1'}catch{}if(x.recognized===false&&!known&&dialog&&!dialog.open&&location.pathname!=='/confidentialite/')dialog.showModal()}).catch(()=>{});})();");
writeFileSync(join(dist, 'privacy.js'), "(()=>{const labels={fr:['Préférences de confidentialité','Les fonctions essentielles restent actives. Les témoins facultatifs sont désactivés par défaut.','Accepter les témoins facultatifs','Refuser / retirer le consentement','Préférence enregistrée.'],en:['Privacy preferences','Essential functions remain active. Optional cookies are off by default.','Accept optional cookies','Reject / withdraw consent','Preference saved.'],es:['Preferencias de privacidad','Las funciones esenciales siguen activas. Las cookies opcionales están desactivadas por defecto.','Aceptar cookies opcionales','Rechazar / retirar consentimiento','Preferencia guardada.']};let choice='denied';try{choice=localStorage.getItem('nutri-consent-v1')==='granted'?'granted':'denied'}catch{};const t=()=>labels[document.getElementById('site-language').value]||labels.fr;const panel=document.getElementById('privacy-controls');function render(){panel.querySelectorAll('[data-privacy]').forEach(e=>e.textContent=t()[Number(e.dataset.privacy)]);panel.querySelectorAll('button[data-choice]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.choice===choice)));}panel.querySelectorAll('button[data-choice]').forEach(e=>e.addEventListener('click',()=>{choice=e.dataset.choice;try{localStorage.setItem('nutri-consent-v1',choice)}catch{};document.dispatchEvent(new CustomEvent('nutri:consent',{detail:{optional:choice==='granted'}}));panel.querySelector('[role=status]').textContent=t()[4];render();}));document.getElementById('site-language').addEventListener('change',render);render();})();");
writeFileSync(join(dist, 'menu-search.js'), "(()=>{const input=document.getElementById('menu-search');if(!input)return;const lang=document.getElementById('site-language'),only=document.getElementById('menu-favorites-only');const labels={fr:['Rechercher un produit','résultats','Mes favoris','Ajouter aux favoris','Retirer des favoris'],en:['Search products','results','My favorites','Add to favorites','Remove from favorites'],es:['Buscar productos','resultados','Mis favoritos','Añadir a favoritos','Quitar de favoritos']};const normalize=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();const cards=[...document.querySelectorAll('main article.card')];let favorites=new Set();try{const saved=JSON.parse(localStorage.getItem('nutri-favorites-v1')||'[]');if(Array.isArray(saved))favorites=new Set(saved.filter(x=>typeof x==='string'));}catch{}const buttons=new Map();for(const card of cards){const b=document.createElement('button');b.type='button';b.className='favorite-toggle';b.addEventListener('click',()=>{if(favorites.has(card.id))favorites.delete(card.id);else favorites.add(card.id);try{localStorage.setItem('nutri-favorites-v1',JSON.stringify([...favorites]));}catch{}filter();});card.append(b);buttons.set(card,b);}function filter(){const t=labels[lang.value]||labels.fr;document.getElementById('menu-search-label').textContent=t[0];document.getElementById('menu-favorites-label').textContent=t[2];const q=normalize(input.value.trim());let count=0;for(const card of cards){const b=buttons.get(card),saved=favorites.has(card.id);b.textContent=saved?'★':'☆';b.setAttribute('aria-pressed',String(saved));b.setAttribute('aria-label',(saved?t[4]:t[3])+' — '+card.querySelector('h3').textContent);card.hidden=(!normalize(card.textContent).includes(q))||(only.checked&&!saved);if(!card.hidden)count++;}document.getElementById('menu-search-count').textContent=count+' '+t[1];}input.addEventListener('input',filter);only.addEventListener('change',filter);lang.addEventListener('change',filter);filter();})();");
writeFileSync(join(dist, 'product-options.js'), "(()=>{const lang=document.getElementById('site-language');if(!lang)return;const labels={fr:['Choisir un format','Format','Ramassage','Livraison','Estimation du format seulement, aucune commande envoyée.'],en:['Choose a size','Size','Pickup','Delivery','Size estimate only, no order submitted.'],es:['Elegir tamaño','Tamaño','Recogida','Entrega','Estimación del tamaño, no se ha enviado ningún pedido.']};function update(){const t=labels[lang.value]||labels.fr;for(const d of document.querySelectorAll('.product-options')){d.querySelector('[data-option-label]').textContent=t[0];d.querySelector('[data-format-label]').textContent=t[1];d.querySelector('[data-preview-note]').textContent=t[4];const o=d.querySelector('select').selectedOptions[0];d.querySelector('.format-preview').textContent=o.value?t[2]+' '+o.dataset.pickup+' · '+t[3]+' '+o.dataset.delivery:'';}}document.querySelectorAll('.product-format').forEach(s=>s.addEventListener('change',update));lang.addEventListener('change',update);update();})();");
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://${company.domain}/sitemap.xml\n`);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).filter((p) => !p.endsWith('.html')).map((p) => `<url><loc>https://${company.domain}${p}</loc></url>`).join('')}</urlset>\n`);
if (!fraudSnippet) console.warn('AVERTISSEMENT: snippets/appel-en-cours.html absent — snippet « appel en cours » non injecté (voir docs/BLOCAGES.md).');
console.log(`OK — ${Object.keys(pages).length} pages, ${catalogue.count} produits → dist/`);
