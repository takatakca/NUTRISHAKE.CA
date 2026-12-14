# Nutrition Shake — P0 deployment and access runbook
Date: 2026-12-11 (America/Toronto)
Project: https://github.com/takatakca/NUTRISHAKE.CA
Target branch: `feat/clone-pppmtl` (PR #3, draft; do not merge until release approval and all acceptance checks pass)

## 1. Current prepared code (not LIVE)

- NDG is the only kitchen authorized by the server order engine in the candidate. Saint-Léonard receives a browse-only reference catalogue of the ten configured brand items: no inherited NDG price, compare-at price, Clover modifiers, add-to-cart action or direct checkout. The priced two-salad offer remains NDG-only.
- Selecting a restaurant now synchronizes the menu-location ID and the restaurant-location ID, including old saved browser sessions.
- Saint-Léonard remains marketplace/phone-only: its direct Clover checkout is disabled; DoorDash is not advertised while its config remains `live: false`; Uber Eats and phone ordering are shown as location options. The cart does not pretend to transfer its items into Uber Eats.
- The Careers page describes role areas only, not active vacancies. The Franchise page is an exploratory inquiry page, is marked `noindex,follow`, and makes no offer, territory, price or earnings claims.
- Both inquiry forms only prepare a `mailto:` draft after the visitor's explicit action. The application itself sends no email.
- Privacy and data-request pages are rewritten for Nutrition Shake in French and English. They avoid unsupported fixed deletion/retention deadlines and describe the role of third-party ordering platforms.
- Homepage/menu metadata are location-neutral for Montréal; sitemap includes Careers and privacy/data-request pages but excludes the `noindex` Franchise page; location Restaurant JSON-LD contains the confirmed 11:00–23:00 weekly hours.
- CI coverage verifies browse-only Saint-Léonard items/search without NDG price or modifiers, strict server order isolation, NDG-only priced offers, no Hochelaga publication while unresolved, shared JSON-LD without kitchen-specific menu prices, privacy/careers/franchise SEO assertions and deep-link scoping.

**Important release qualification:** Saint-Léonard's candidate menu is read-only reference content, not a verified sellable menu or stock claim. It intentionally hides prices, discounts and modifier groups because no independent Saint-Léonard Clover snapshot is available. Validate the actual merchant inventory and channel catalogue before enabling any sale or publishing a price.

## 2. Coolify / hosting access required (P0: temporary homepage)

Historical statement superseded on 2026-12-14: the public root is currently readable as the Nutrition Shake site and /order, but no production deployment SHA for PR #3 is established. See the dated correction below.

An authorized operator needs to provide or open, in the existing approved account:
1. The Coolify instance URL and the exact project/resource/service for `nutrishake.ca` (not just a general server dashboard).
2. Confirmation of the connected GitHub repository `takatakca/NUTRISHAKE.CA`, the intended production branch, and the exact release SHA to deploy.
3. The configured build/start commands and runtime: pinned dependencies, `NITRO_PRESET=node-server`, Node/Bun versions, and `node .output/server/index.mjs` (or the verified Coolify equivalent).
4. Read-only inspection of current domain bindings, apex/`www` routing, DNS targets, certificate status and current container/release logs.
5. Owner-managed production environment configuration for all required variables from `.env.example` and `docs/DEPLOYMENT.md`. Never paste values into chat or commit them. At minimum confirm `PUBLIC_SITE_URL`, Clover production merchant/webhook values, `DATABASE_URL`, canonical TAKATAK Supabase auth values only if enabled, and any enabled payment/notification providers.
6. The production PostgreSQL instance, current schema/migration level, least-privilege app role, and whether the database is the intended Nutrition Shake tenant database. Do not apply migrations to an unidentified database.
7. A timestamped pre-deployment database/volume backup, evidence the backup can be read, a tested restore point or restore rehearsal, and the exact rollback procedure and owner.

### Safe deployment sequence after access is granted

1. Confirm P0 business facts and current branch head; review the PR diff and exact green CI SHA.
2. Confirm a current backup and restore/rollback path before any release.
3. Configure secrets only inside the authorized hosting secret manager.
4. Apply only the reviewed migrations in order to the identified production database, then verify the least-privilege application connection.
5. Deploy the approved SHA to the intended Coolify resource; do not merge or change DNS until the app is healthy.
6. Verify `GET /healthz` reports `service=nutrishake`, `status=ok`, and the exact expected 40-character commit; verify `/`, `/menu`, `/locations`, both location pages, `/contact`, `/careers`, `/franchise` (noindex), `/privacy.html`, `/data-deletion.html`, `/robots.txt` and `/sitemap.xml`.
7. Verify canonical/metadata/schema, redirects, TLS, mobile/browser journeys, accessible keyboard behavior, and logs. Run no real order, payment or purchase.
8. Confirm both locations show only the approved location-specific channels; confirm Saint-Léonard cannot enter the NDG direct checkout path.
9. Keep the release status PARTIAL until every live acceptance check and the rollback/restore evidence is recorded.

## 3. Merchant console access required (P0: catalogue, hours and availability)

Public snapshots show mismatched cross-brand catalogues on Uber Eats and DoorDash. The pages themselves cannot repair merchant catalogues.

An authorized owner/operator must open:
- **Uber Eats Manager** for the Nutrition Shake NDG storefront and Nutrition Shake Saint-Léonard storefront. Confirm each storefront's merchant identity, address, menu, modifier groups, taxes/fees, operating hours, pickup/delivery toggles and service-area behavior. The public availability message is address-dependent and must not be treated as a universal delivery outage.
- **DoorDash Merchant Portal** for NDG storefront ID `27510307`. Confirm whether its generic/other-brand categories are an intentional shared kitchen catalogue or an incorrect brand/store mapping; change only after owner approval. Saint-Léonard DoorDash store `33596565` is currently marked inactive in the candidate config due to a POS outage; do not enable it without merchant confirmation.
- **Clover merchant dashboard / Online Ordering** for NDG (public online-order destination currently references store `6280`). Verify the merchant identity, Nutrition Shake menu, price/modifier snapshot and fulfilment settings. The public web-reader only exposes a JavaScript shell; a storefront browser test is needed, but must stop before any submit/pay action.

Before changing catalogue content, compare the authorized current Clover item snapshot with `src/config/brands.ts`, `src/config/clover-item-map.ts` and the master menu source. Reconcile per-channel pricing without silently overwriting merchant prices. Do not add the six candidate frappés/refreshments until their current recipes, sizes, prices and orderability are confirmed.

## 4. Google Drive access required

Google Drive is currently `DISABLED_BY_ADMIN`, with installation `NOT_AVAILABLE`; no Drive connector is exposed in this session. The Drive folder, original notes and project source sheets therefore have not been read or updated in this continuation.

An administrator must enable the Google Drive connector for this workspace/account and the owner must grant access to the official Nutrition Shake folder. Once enabled, read the current originals before any further business-data mutation, especially:
- `Blocages et décisions` / brand operations blocker file (including whether Hochelaga is paused/closed/transferred).
- The current Nutrition Shake menu master and the Clover additions sheet (six candidate drinks, sizes, prices, availability).
- The verified ordering-links register and store-to-platform account mapping.
- Per-location directory cards / approved opening hours and delivery/pickup price rules.
- Legal approval of Privacy Policy/data-request wording; current employment/franchise approval; approved brand photos and location status.

After reading, save this runbook and the updated project notes into the official Nutrition Shake Drive folder. Do not report Drive synchronized until the write and read-back both succeed.

## 5. Business facts still requiring owner confirmation

- Hochelaga: the company master lists 3583 rue Sainte-Catherine E (H1W 2E6), but the current candidate site intentionally shows only NDG and Saint-Léonard based on later project instructions. Keep Hochelaga unpublished until its current operating status and transfer/closure decision are confirmed.
- Hours: the company master specifies 11:00–23:00 every day for Nutrition Shake. Third-party snapshots have shown conflicting values. Keep the master values in the candidate; correct ON2GO/Uber Eats/DoorDash only with authorized accounts after verifying the current approved schedule.
- Menu: use the Nutrition Shake brand subset, not the historic 198-product shared catalogue. Confirm the ten candidate products and Saint-Léonard inventory before publication. The six drinks shown as call-to-order on a public brand page need current prices/recipes/availability before adding to ordering.
- Pricing rules differ by channel and the Taco trio/pack has a documented Clover/master price mismatch (NS-17); do not change Clover price or expose a blocked modifier without a fresh merchant snapshot.
- Kitchen-approved serving sizes, ingredients, allergens and nutrition values are still absent; never infer them.

## 6. Acceptance matrix and no-transaction test plan

| Area | Acceptance evidence | Current state |
|---|---|---|
| Website release | Exact `/healthz` commit SHA matches approved release; no holding page | Blocked: Coolify target/access |
| Addresses | Owner confirms active stores; NAP matches approved source | Blocked: Hochelaga status |
| Menu | NDG sells only server-allow-listed items; Saint-Léonard reference menu shows no NDG prices/options and is not orderable in direct checkout | CI-tested candidate; Saint-Léonard merchant verification pending |
| Uber Eats / DoorDash | Correct store identity, catalogue, hours and location-specific availability | Blocked: merchant consoles |
| Clover | Correct NDG menu/price/options; no Saint-Léonard direct checkout | Candidate code guarded; merchant verification pending |
| SEO | sitemap, robots, canonical, metadata and JSON-LD pass local CI | Candidate code; production proof pending |
| Privacy/legal | French/English content approved by legal/privacy owner | Draft wording updated; legal approval pending |
| Mobile/accessibility/performance | CI desktop/mobile browser contact checks; independent Lighthouse, CWV, physical-device and keyboard checks | CI browser step green at e1eec90; LIVE performance/accessibility measurements pending |
| Backup/rollback | Backup, restore evidence and rollback owner recorded | Blocked: Coolify/DB access |

Manual browser retests must stop before any order submission, payment redirect confirmation, charge, booking, or purchase. Do not use a live customer address as a synthetic delivery test; use an owner-authorized test address where allowed.

## 7. Explicit non-actions

No email or draft was sent or created. No merchant platform, Coolify setting, DNS, production database, secret, payment, order or purchase was changed. No merge, deployment, destructive action, reset or logout was performed.

## 8. Completion rule

Status remains **EN COURS — NON FINALISÉ** until the target Coolify deployment is proven, the P0 address/menu/hour decisions are verified and merchant listings corrected, the Drive originals have been read and notes synchronized, and all post-deploy non-transactional checks pass. The candidate CI alone is not a 100% LIVE certification.

## Actualisation — 11 décembre 2026 — candidat validé, production bloquée

### Menu Saint-Léonard : catalogue de référence, pas de vente directe

- Le candidat `src/data/menu.ts` sépare maintenant `locationIds` (autorisation stricte de vendre via le moteur serveur) de `menuLocationIds` (autorisation d’afficher une référence catalogue). Les dix articles configurés sont visibles à NDG et Saint-Léonard, mais `locationIds` reste limité à NDG jusqu’à validation du Clover de Saint-Léonard.
- `menuItemForLocation()` retire prix, prix barrés et groupes de modificateurs lorsqu’un item est vu depuis une cuisine où il n’est pas autorisé à la vente; l’état `displayOnly` entraîne un CTA « Consulter », sans ajout au panier.
- La vue de référence Saint-Léonard n’hérite pas de l’inventaire NDG; elle ne masque pas un plat en fonction du stock d’une autre cuisine. Aucun prix, stock, recette, format ou modificateur n’est affirmé pour Saint-Léonard.
- La recherche utilise la même vue filtrée. Les liens profonds `/order?item=…` résolvent l’article via les articles visibles de la cuisine sélectionnée, pas via l’objet Clover brut.
- Le panier de référence ne montre ni prix/options/instructions de NDG, ni sous-total, ni checkout direct; il indique que rien n’est transféré à Uber Eats et propose de reconstruire la commande sur la plateforme ou d’appeler.
- L’offre tarifée « deux salades + 2 breuvages » reste NDG seulement. Le JSON-LD du menu partagé ne publie plus d’`Offer`/prix de cuisine, pour éviter d’attribuer le tarif NDG à Saint-Léonard.
- Le moteur de commande serveur conserve l’isolation par `locationIds`; le test d’origine qui rejette un article envoyé à une autre succursale n’a pas été supprimé ni affaibli.

### CI — tête actuelle

- SHA candidat : `e1eec907978e90069f0fa76b604178ba1cf8bba2` sur `feat/clone-pppmtl`; PR #3 reste `open`, `draft=true`, `merged=false`, base `663624a702378cabce588712f187544ee8a40141`.
- Run push : https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48802517289 — succès.
- Run pull request : https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48802508299 — succès.
- Les deux exécutions ont réussi le build Nitro, le typecheck, le lint, les tests sécurité/commande/marque/intégrations et le contrôle navigateur desktop/mobile; le job PostgreSQL a aussi réussi migrations en base jetable, rôle applicatif limité, isolation multi-tenant, paiements atomiques, leases et commandes Clover/dispatch durables.
- Ce résultat prouve le candidat CI, pas un déploiement Coolify, une migration de production, une validation des vitrines marchandes ni une restauration/rollback LIVE.

### Retest public — 11 décembre 2026

- `https://nutrishake.ca/` affiche encore « Notre nouveau site arrive bientôt » et renvoie vers ON2GO : le P0 de page d’attente demeure.
- `https://on2go.ca/restaurants/nutrition-shake/` : la fiche indique les deux cuisines; NDG 16 h–3 h, Saint-Léonard 9 h–21 h; menu de 10 articles et destination Clover pour NDG, Uber Eats pour Saint-Léonard.
- `https://www.pppmtl.com/marques/nutrishake` : fiche de marque affichant NDG 16 h–3 h, Saint-Léonard 11 h–23 h et 16 entrées de menu, dont six frappés/rafraîchissements « call us » non disponibles en commande en ligne.
- Uber Eats Saint-Léonard : https://www.ubereats.com/ca/store/nutri-shake-saint-leonard/jApp7hZnWqeo5n_bcHCV2g affiche 11 h–23 h quotidien, mais aussi « Delivery unavailable / Too far to deliver » pour le contexte de consultation; sa page expose plusieurs groupes de catégories de cantine génériques. Cela ne prouve pas une indisponibilité universelle : la zone dépend de l’adresse.
- Les horaires visibles se contredisent toujours : annuaire ON2GO (NDG 16–3, SL 9–21) vs fiche de marque/Uber Eats SL (11–23). Le fichier maître projet spécifie 11–23 pour Nutrition Shake; ne pas corriger les plateformes sans compte marchand et validation du propriétaire.
- Le lecteur public DoorDash n’a pas permis de confirmer le menu actuel lors de ce retest. Les constats antérieurs de vitrine générique restent à vérifier dans Merchant Portal; ne pas activer le storefront Saint-Léonard DoorDash déclaré inactif.

### Accès et arbitrages toujours requis

- **Coolify** : URL de l’instance, ressource exacte `nutrishake.ca`, branche/SHA configurés, DNS/TLS, logs, variables dans le gestionnaire de secrets, base/role/migrations et preuve de sauvegarde/restauration/rollback. Aucun accès disponible pendant cette reprise.
- **Uber Eats Manager** : accès propriétaire aux magasins NDG et Saint-Léonard pour mapper les bons storefronts, valider catalogue/options/prix, heures et zones de livraison.
- **DoorDash Merchant Portal** : accès au magasin NDG `27510307` pour confirmer les catégories/liaisons; ne pas activer Saint-Léonard `33596565` tant qu’un propriétaire ne confirme pas le statut.
- **Clover merchant / Online Ordering** : accès à la cuisine NDG (`6280`) pour vérifier le menu exact, les prix, les options et le checkout; obtenir le snapshot propre à Saint-Léonard avant d’autoriser la vente dans cette cuisine.
- **Google Drive** : connecteur toujours désactivé par l’administration (`DISABLED_BY_ADMIN`, `NOT_AVAILABLE`). Les notes Drive sources n’ont pas pu être lues et aucune note Drive n’a été écrite. Un administrateur doit activer le connecteur et partager le dossier officiel avant toute synchronisation.
- **Décision d’adresse** : Hochelaga demeure non publiée; les notes historiques et le fichier maître se contredisent sur son statut. Confirmer si deux cuisines seulement sont les seules unités actuelles.
- **Validation juridique** : politique de confidentialité / demandes de suppression à faire approuver par le responsable légal/confidentialité; les données nutritionnelles, allergènes et portions exigent les fiches de cuisine.

### Mesures et non-actions

- Pas de mesure Lighthouse/PageSpeed/Core Web Vitals de production ni de certification d’accessibilité sur appareil physique; le contrôle navigateur CI ne les remplace pas.
- Aucun email ni brouillon envoyé/créé, aucune commande, achat, paiement ou réservation, aucune action dans Coolify, Clover, Uber Eats, DoorDash ou base de production. Pas de fusion, déploiement, DNS, reset, suppression ou déconnexion.

**Statut : candidat CI validé, mais projet EN COURS — NON FINALISÉ — pas 100 % LIVE.**

## 9. Actualisation du candidat et retest LIVE — 2026-12-11

### Modèle final de menu candidat

- NDG reste la seule cuisine dont `locationIds` autorise la vente dans le moteur de commande.
- Saint-Léonard possède un catalogue de consultation des dix articles configurés (`menuLocationIds`), sans prix, prix barrés, modificateurs, disponibilité de stock ni ajout au panier dérivés de NDG. L’offre tarifée reste NDG uniquement.
- Les fiches produit affichent « Consulter » et un avertissement; la sortie vers Uber Eats ne transfère pas le panier et demande au client de reconstruire la commande. Le panier référence masque les prix, sous-totaux et détails de variantes. `DirectLocation` bloque le checkout direct de Saint-Léonard.
- Search, navigation/menu et deep-link respectent le contexte de cuisine. Le deep-link `/order?item=…` utilise la vue du menu de la cuisine active. Le serveur vérifie toujours `locationIds` avant de créer une commande.
- Le JSON-LD partagé du menu n’expose pas de prix d’`Offer` non confirmés par cuisine.

### Statut CI du commit `e1eec907978e90069f0fa76b604178ba1cf8bba2`

- https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48802517289 — vert (push).
- https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48802508299 — vert (pull request).
- Build Nitro, TypeScript, lint, tests sécurité/commandes/marque/intégrations, navigateur desktop/mobile et job PostgreSQL complet réussis. PostgreSQL est une base jetable de CI, pas la base de production.
- PR #3 demeure draft/open/unmerged; la production n’a pas été déployée.

### Retest public et écarts — 11 décembre 2026

- Le domaine racine affiche encore la page d’attente et le lien ON2GO.
- ON2GO publie NDG 16 h–3 h et Saint-Léonard 9 h–21 h; la fiche pppmtl.com/marques/nutrishake publie NDG 16 h–3 h et Saint-Léonard 11 h–23 h; Uber Eats SL publie 11 h–23 h et indique une livraison non disponible/trop éloignée pour l’adresse de consultation.
- Les menus publics ne sont pas concordants : ON2GO 10 articles, page de marque 16 articles (six drinks/frappés sur appel), Uber Eats SL montre aussi de nombreuses catégories génériques. Le menu Clover/marketplace doit être réconcilié avec chaque console marchande.
- L’adresse Hochelaga reste en suspens; aucun changement d’adresse, horaire, prix ou catalogue externe n’a été fait.

### Critères P0 encore non réalisés

1. Publier la nouvelle page dans Coolify et prouver SHA LIVE dans `/healthz`; Coolify, DNS/TLS, secrets, DB, sauvegarde et rollback non accessibles.
2. Faire confirmer la décision finale des emplacements, particulièrement Hochelaga, puis mettre à jour les fiches locales uniquement avec les comptes autorisés.
3. Corriger et vérifier le mapping/menu réel des deux magasins dans Uber Eats Manager, NDG dans DoorDash Merchant Portal et NDG dans Clover Online Ordering.
4. Arbitrer/mettre à jour les heures et zones de livraison avec le propriétaire; ne pas inférer l’indisponibilité générale Uber Eats à partir d’une seule adresse.
5. Activer le connecteur Google Drive et relire/synchroniser les originaux avant de déclarer les notes aux deux endroits.

### Google Drive

État re-vérifié : `DISABLED_BY_ADMIN`; politique d’installation `NOT_AVAILABLE`. Les notes Drive n’ont pas été modifiées. Le propriétaire/admin doit activer Google Drive et accorder l’accès au dossier Nutrition Shake; après autorisation, relire `Blocages et décisions`, le catalogue maître, la feuille Clover des articles à ajouter, le registre de liens marchands et les fiches d’adresses/heures avant d’écrire la note.

**Statut global : candidat CI validé — pas de preuve de mise en production ni de certification 100 % LIVE.**

## Vérification fraîche — 11 décembre 2026, 10 h 30 HNE

### Références GitHub et PR #3
- Tête de `main` relue par `refs/heads/main` : `67205019f7a1cdb816f8265d14e33d1c12881262` (commit documentaire « docs: append December 11 candidate status and P0 blockers »).
- PR #3 : `feat/clone-pppmtl` tête `436b07dc9a793f693354b9149545a8fa54dcbacf`, toujours `open`, `draft=true`, `merged=false`, `mergeable=true`; base SHA enregistrée par l’API PR : `663624a702378cabce588712f187544ee8a40141`. La PR n’est pas fusionnée et reste un brouillon.
- Comparaison du SHA base PR `663624a` à la tête actuelle de `main` `67205019f7a1cdb816f8265d14e33d1c12881262` : `main` est en avance de 7 commits, 0 en retard; les quatre fichiers touchés sont documentaires : `docs/BLOCAGES.md`, `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`, `docs/REPRISE-2026-12-10.md`, `docs/REPRISE-2026-12-11.md`.
- Comparaison de `main` actuel `67205019f7a1cdb816f8265d14e33d1c12881262` à la tête PR `436b07dc9a793f693354b9149545a8fa54dcbacf` : historique divergent; branche PR en avance de 86 commits et en retard de 7 par rapport à `main` actuel. Ne pas présenter la branche PR comme synchronisée/up-to-date. Le rapprochement documentaire devra être revu avant toute fusion. Aucun merge effectué.

### CI — têtes actuelles exactes
- PR #3 head `436b07dc9a793f693354b9149545a8fa54dcbacf` : run PR #140 `48803146769` terminé `success`; run push #139 `48803126296` terminé `success`.
- Les deux jobs PR #140 ont réussi : « Typecheck, lint, tests and server build » (build Nitro, TypeScript, lint, tests sécurité/commande/marque/intégrations, contrôle contact/formulaires Playwright desktop/mobile) et « PostgreSQL schema and tenant isolation » (migrations sur PostgreSQL jetable, rôle limité, isolation multi-tenant, paiements atomiques, leases et commandes/dispatch durables).
- Le run push #139 confirme les mêmes deux jobs au vert sur le même SHA. Ces jobs utilisent la CI et une base jetable, pas les services ou secrets de production.
- `main` head `67205019f7a1cdb816f8265d14e33d1c12881262` : run « Finalisation CI » #66 `48803141623` terminé `success`; job build, tests, syntaxe, serveur HTTP isolé sans secrets LIVE, PostgreSQL local jetable et parcours navigateur. Cette exécution valide le workflow de `main`, pas le déploiement de la PR sur le domaine.
- Les URLs d’exécution : `https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48803146769`, `https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48803126296`, `https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48803141623`.

### Preuve publique LIVE
- Lecture GET publique de `https://nutrishake.ca/` le 11 décembre : titre « Nutrition Shake — Montréal », texte « Salades protéinées et options santé — Montréal », puis « Notre nouveau site arrive bientôt »; le CTA « Voir le menu et commander » renvoie vers ON2GO. Le nouveau site Nitro de la PR n’est donc pas prouvé servi par le domaine.
- Les ouvertures publiques de `/healthz`, `/menu/`, `/robots.txt`, `/sitemap.xml` et `/contact/` ont retourné une erreur d’accès du lecteur. Cela ne constitue pas un code HTTP 404/5xx et aucun SHA LIVE n’est obtenu. Un essai HTTP GET depuis l’environnement de travail a échoué avant connexion sur la résolution DNS locale; ne pas interpréter cet échec comme une panne du domaine.
- Aucun état de déploiement Coolify, journal de déploiement ou SHA de production n’a pu être lu avec les accès présents. CI verte ≠ production déployée; pas de preuve backup/restore/rollback.

### Blocage propriétaire/opérateur et prochaine action exacte
1. **P0 Coolify/domaine** — l’opérateur doit fournir l’URL de l’instance Coolify et autoriser une session de lecture sur la ressource/projet exact qui sert `nutrishake.ca`, ou fournir un relevé exporté/redacté contenant le nom de ressource, état/horodatage du dernier déploiement, branche et SHA configurés/servis, domaines apex/www, journaux de build/start/runtime et détails DNS/TLS. Ne pas transmettre les valeurs secrètes dans GitHub. Vérifier ensuite les noms/présence des paramètres, le service PostgreSQL et les migrations sans exposer leurs valeurs; produire une preuve de sauvegarde restaurable et un plan rollback avant publication.
2. **Clover / marketplaces** — l’opérateur propriétaire doit accorder la lecture des magasins NDG et Saint-Léonard dans Clover Online Ordering et Uber Eats Manager (les deux vitrines), ainsi que DoorDash Merchant Portal NDG (`27510307`). Vérifier mapping, menu, modificateurs, prix, taxes, heures et zones. Ne pas activer DoorDash Saint-Léonard (`33596565`) sans décision du propriétaire; ne pas autoriser la vente directe Saint-Léonard sans inventaire/prix Clover propre à cette cuisine.
3. **Décisions métier** — Matt doit confirmer menu officiel (10/16/198 entrées historiques), deux cuisines ou Hochelaga également, horaires exacts et règle des prix pickup. Fournir les fiches de recettes et portions, ingrédients et allergènes pour chaque plat, puis approbations juridiques/confidentialité et photos réelles. Ne rien déduire.
4. **Google Drive** — état confirmé : `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; aucun connecteur Drive exposé à cette session. L’administrateur doit activer le connecteur et accorder le dossier officiel. Les notes Drive n’ont pas été lues ni écrites; aucune synchronisation affirmée.

### Limites et non-actions
- Aucun email ni brouillon créé/envoyé, aucune commande, réservation, transaction, paiement ou achat; aucun secret consulté, aucune modification Coolify/Clover/marketplace/DNS/DB de production; aucun merge, déploiement, reset ou suppression.
- Statut : **CI actuelle validée sur les têtes vérifiées; EN COURS — NON FINALISÉ — pas de certification 100 % LIVE.**
- Prochaine étape exécutable après l’action propriétaire : relire le déploiement Coolify et le SHA, puis faire des GET HTTPS sur la racine, `/healthz`, les routes essentielles et les assets, en vérifiant que le SHA servi est le candidat validé; seulement ensuite poursuivre la recette LIVE et le rollback contrôlé.




## Contrôle de reprise — 11 décembre 2026 — 12 h 24 HNE

### État GitHub au moment du contrôle
- `main` : `a001206934922d9064afe1123ea9de462e8fb0e6` (référence relue depuis l’API GitHub).
- `feat/clone-pppmtl` / PR #3 : `8494981a79ecbd8c7169472b6b6c32369ad5c411`. La PR reste `open`, `draft=true`, `merged=false`, `mergeable=false`; aucun SHA de merge.
- Comparaison de `main` vers la branche PR : état `diverged`, branche PR **87 commits en avance et 8 en retard**, base commune `663624a702378cabce588712f187544ee8a40141`. La PR annonce 87 commits et 765 fichiers changés. Les historiques ne sont pas synchronisés. Ne pas forcer une mise à jour de branche ni fusionner avant réconciliation et revue complète du différentiel.

### CI — SHA exacts relus
- `main` `a001206934922d9064afe1123ea9de462e8fb0e6` : « Finalisation CI » run #67, ID `48815289378`, terminé `success`; job `build` réussi. [Run](https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48815289378).
- PR head `8494981a79ecbd8c7169472b6b6c32369ad5c411` : « Nutrition Shake CI » push run #141, ID `48815294394`, terminé `success`; jobs « PostgreSQL schema and tenant isolation » et « Typecheck, lint, tests and server build » réussis. [Run](https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48815294394).
- Recherche des exécutions `pull_request` pour le SHA PR exact : aucun run distinct retourné. Le run push vert n’est pas présenté comme un nouveau run `pull_request`.
- La CI utilise des environnements et PostgreSQL jetables; elle ne prouve ni déploiement, ni migrations LIVE, ni paiement réel, ni restauration de sauvegarde.

### Preuve publique LIVE — lecture seule
- GET consulté sur `https://nutrishake.ca/` : page « Nutrition Shake », sous-titre « Salades protéinées et options santé — Montréal », message « Notre nouveau site arrive bientôt » et CTA « Voir le menu et commander » vers ON2GO. La nouvelle application de la branche PR n’est toujours pas prouvée sur le domaine.
- Les lectures de `/healthz`, `/menu/` et `/robots.txt` ne sont pas accessibles avec le lecteur web courant. Ne pas en déduire un code HTTP 404/5xx; aucun SHA LIVE n’a été exposé.
- Aucun accès de lecture Coolify ni preuve vérifiable d’un projet déployé, d’une branche/SHA active, de logs ou d’un état DNS/TLS n’est disponible dans cette session. Pas de preuve backup/restore/rollback.

### Blocages propriétaire/opérateur — actions précises
1. **Opérateur Coolify / DNS** : fournir l’URL Coolify et une lecture autorisée sur la ressource qui sert `nutrishake.ca`, ou un export expurgé indiquant nom/état/heure du dernier déploiement, branche et SHA déployés, domaines apex/www, journaux build/start/runtime et état DNS/TLS. Ne pas joindre de valeurs de secrets. Ensuite vérifier présence des noms de variables, PostgreSQL/migrations, puis une sauvegarde restaurable et le plan de rollback avant toute publication.
2. **Réconciliation Git** : le responsable du dépôt doit convenir du point d’intégration entre `main` et `feat/clone-pppmtl`, résoudre les conflits documentaires et de code, préserver les ajouts des deux côtés, relire le diff complet et relancer CI. La PR reste ouverte et brouillon; aucune fusion faite.
3. **Comptes marchands** : fournir l’accès de consultation propriétaire à Clover Online Ordering NDG et Saint-Léonard, Uber Eats Manager pour les deux vitrines et DoorDash Merchant Portal NDG (`27510307`). Comparer SKU/catalogue, modificateurs, prix, taxes, heures et zones. Ne pas activer DoorDash Saint-Léonard (`33596565`) sans décision explicite; ne pas vendre à Saint-Léonard sur les tarifs/inventaire NDG.
4. **Décisions de Matt** : confirmer le périmètre de menu (10 articles ON2GO, 16 éléments sur la fiche marque, ou 198 fiches du catalogue générique), les établissements à afficher (NDG + Saint-Léonard ou Hochelaga aussi), les heures officielles et la règle de prix de cueillette. Fournir les recettes/portions, ingrédients et allergènes approuvés, ainsi que les validations juridiques/confidentialité et photos officielles. Aucun de ces éléments ne doit être inventé.
5. **Google Drive** : vérification du connecteur au moment du contrôle : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun fichier Drive n’a été lu ou écrit. L’administrateur doit activer le connecteur et donner accès au dossier officiel Nutrition Shake; ensuite relire les sources avant toute synchronisation. Aucune synchronisation Drive n’est revendiquée.

### Non-actions et statut
- Aucun email ou brouillon, aucune commande/achat/paiement/réservation, aucun accès à des secrets, aucune action Coolify/marketplace/DNS/DB de production, aucun merge ou déploiement.
- **EN COURS — NON FINALISÉ — pas de certification 100 % LIVE.** Les deux CI vérifiées sont vertes, mais le domaine sert encore la page d’attente et les blocages opérateur/propriétaire ci-dessus empêchent la validation de bout en bout.
- Prochaine action exécutable dès réception de l’accès Coolify en lecture : relever le SHA réellement servi et comparer avec le candidat CI; vérifier les routes et assets en HTTPS; produire la preuve de recette, backup restaurable et rollback. Ne pas annoncer « terminé » avant ces preuves et arbitrages.


## Vérification reprise — 11 décembre 2026, 12 h 27 HNE

### État GitHub et CI — têtes relues après les notes précédentes
- `main` reste à `f5b03a47c20f3401a76c32971ccac352b2f1c95a`; tête PR `feat/clone-pppmtl` reste à `d08fe82f5b5d6c243be1ddf8aced6dc332ca2b4d`.
- PR #3 reste `open`, `draft=true`, `merged=false`, `mergeable=false`; aucun merge commit. Sa tête est `d08fe82f5b5d6c243be1ddf8aced6dc332ca2b4d`, la base enregistrée est `663624a702378cabce588712f187544ee8a40141`.
- Comparaison de `main` à la branche PR : historique `diverged`, PR en avance de **88** commits et en retard de **9** commits; merge base `663624a702378cabce588712f187544ee8a40141`. État GitHub `dirty`. Ne pas forcer l’update branch ni fusionner sans réconciliation explicite, résolution des conflits et revue du diff complet.
- CI `main` : Finalisation CI run #68, ID `48836287729`, événement `push`, terminé `success`; job `build` réussi. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48836287729
- CI PR head : Nutrition Shake CI run #142, ID `48836292432`, événement `push`, terminé `success`; les deux jobs « PostgreSQL schema and tenant isolation » et « Typecheck, lint, tests and server build » sont `success`. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48836292432
- Recherche de run événement `pull_request` attaché au SHA PR exact : aucun résultat distinct. Ne pas qualifier le run #142 de run `pull_request`; c’est un run `push`. CI verte sur la tête documentaire ≠ application déployée ou validée en production.

### Déploiement et workflows — lecture seule
- Lecture des workflows YAML de `main` et de `feat/clone-pppmtl` : les workflows accessibles sont des jobs CI/build/tests et tests PostgreSQL isolés; aucun job de publication Coolify ou de déploiement production n’y est défini.
- Aucun accès Coolify ni preuve externe du projet déployé, de la branche/SHA réellement servis, des logs de production, des secrets, de la base LIVE ou des sauvegardes n’est disponible dans cette session. Ceci ne permet pas d’affirmer qu’aucun déploiement manuel n’existe; cela signifie qu’aucun déploiement vérifiable n’est prouvé.
- Le tableau GitHub Deployments n’a pas pu être consulté par le lecteur utilisé. Aucun SHA LIVE ou identifiant de déploiement vérifié n’a été obtenu.

### Preuve publique LIVE — 11 décembre
- Consultation de `https://nutrishake.ca/` : page « Nutrition Shake », sous-titre « Salades protéinées et options santé — Montréal », message « Notre nouveau site arrive bientôt » et liens « Voir le menu et commander » / « See the menu and order » vers ON2GO. Le domaine racine ne sert donc pas la nouvelle application démontrée par la PR à la lecture du jour. Source consultée : https://nutrishake.ca/
- Les URLs `/healthz` et `/menu/` ne sont pas accessibles via le lecteur web. C’est une limite de lecture, pas une preuve de code HTTP 404 ou 5xx. Aucun SHA d’application n’est exposé publiquement par ces tests.

### Accès tiers et actions bloquées
1. **Opérateur Coolify** : fournir l’URL d’instance et autoriser la lecture de la ressource qui dessert `nutrishake.ca`, ou fournir un export expurgé avec nom de ressource, dernier état/date de déploiement, branche et SHA réellement déployés, domaines apex/www, logs build/start/runtime et informations DNS/TLS. Ne jamais publier de valeurs secrètes. Ensuite contrôler présence des variables nécessaires, service PostgreSQL/migrations, sauvegarde restaurable et plan de rollback.
2. **Réconciliation PR** : le responsable Git doit décider de l’intégration entre `main` et `feat/clone-pppmtl`, résoudre les changements divergents (88 en avance / 9 en retard), préserver le contenu des deux lignes, examiner le diff complet puis relancer CI; garder la PR non fusionnée en attendant cette revue.
3. **Comptes marchands** : fournir lecture autorisée de Clover Online Ordering pour NDG et Saint-Léonard, Uber Eats Manager pour les deux vitrines, et DoorDash Merchant Portal NDG (`27510307`). Vérifier produits, modificateurs, prix, taxes, heures et zones. Ne pas activer DoorDash Saint-Léonard (`33596565`) sans autorisation explicite.
4. **Décisions propriétaire** : confirmer 10/16/198 éléments de menu, emplacements et statut d’Hochelaga, horaires, règle de prix de cueillette; fournir recettes, portions, ingrédients, allergènes, validations légales et images officielles. Ne rien inventer.
5. **Google Drive** : connecteur re-vérifié : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. L’administrateur doit activer le connecteur et accorder l’accès au dossier officiel avant lecture puis mise à jour. Aucun document Drive n’a été lu ou écrit; aucune synchronisation Drive n’est revendiquée.

### Statut et non-actions
- Statut : **EN COURS — NON FINALISÉ — pas de certification 100 % LIVE**. CI #68 et #142 vertes, mais racine publique en page d’attente, PR divergente/non fusionnable et Coolify/production non vérifiables.
- Aucun courriel ou brouillon, aucune commande/achat/paiement/réservation, aucune donnée personnelle approuvée ou partagée, aucun secret consulté, aucune action sur les comptes marchands, DNS, Coolify ou DB de production; aucun merge, déploiement ou reset.
- Prochaine action concrète : obtenir la lecture Coolify / export expurgé, identifier le SHA réellement servi, puis tester en HTTPS les routes et assets, effectuer la recette LIVE, et vérifier la sauvegarde restaurable et le rollback. Ne pas déclarer finalisé avant preuve end-to-end.



## Vérification de reprise — 11 décembre 2026 — 13 h 06 HNE

### Branches et PR #3
- Tête `main` re-vérifiée : `8870f1aa9f57e023a708eb951b57ba96431a8369`.
- Tête `feat/clone-pppmtl` re-vérifiée : `8b8ff7787e28e2d1ea52e7d159be9e14ca85c150`.
- PR #3 : `open`, `draft=true`, `merged=false`, `mergeable=false`, état API `dirty`, 89 commits, 765 fichiers modifiés; base `663624a702378cabce588712f187544ee8a40141`.
- Comparaison `main` → branche PR : `diverged`, 89 commits en avance et 10 en retard; base commune `663624a702378cabce588712f187544ee8a40141`. Les deux fichiers documentaires touchés sur les deux côtés, depuis cette base, restent `docs/BLOCAGES.md` et `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`. Ce n’est pas une liste exhaustive des conflits; le diff complet doit être revu. Ne pas forcer l’update branch ou merger.

### CI exacte des têtes relues
- `main` `8870f1aa9f57e023a708eb951b57ba96431a8369` : Finalisation CI run #69, ID `48840431534`, événement `push`, terminé `success`; job `build` réussi. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48840431534
- `feat/clone-pppmtl` `8b8ff7787e28e2d1ea52e7d159be9e14ca85c150` : Nutrition Shake CI run #143, ID `48840436281`, événement `push`, terminé `success`; jobs « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation » réussis. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48840436281
- Recherche des runs `pull_request` pour la tête PR exacte : aucun run distinct retourné. Le #143 est un run `push`, pas un run `pull_request`. Les vérifications sont en CI isolée; elles ne prouvent pas le déploiement en production.

### Domaine public et preuve de déploiement
- Lecture publique de `https://nutrishake.ca/` à cette reprise : titre « Nutrition Shake », sous-titre « Salades protéinées et options santé — Montréal », texte « Notre nouveau site arrive bientôt » et CTA vers ON2GO. La nouvelle application de la PR n’est toujours pas prouvée sur le domaine racine. Source publique : https://nutrishake.ca/
- `/healthz` et `/menu/` ne sont pas accessibles au lecteur web utilisé; ne pas traduire cette limite en code HTTP 404/5xx et aucun SHA LIVE n’est exposé.
- Les pages GitHub Deployments/API Deployments ne sont pas lisibles via les outils de cette session. Aucun identifiant de déploiement, état Coolify, SHA de production, logs runtime, preuve de DB LIVE, sauvegarde/restauration ou rollback n’a été obtenu. Cela ne permet pas de conclure qu’aucun déploiement manuel externe n’existe; cela signifie qu’aucun déploiement vérifiable n’est prouvé.
- Les workflows GitHub lus restent des workflows de CI/build/tests isolés et ne contiennent pas de job Coolify de publication.

### Connecteurs, accès manquants et prochaine action
1. **Coolify / DNS (P0)** : opérateur doit fournir l’URL de l’instance et un accès de lecture sur la ressource qui sert `nutrishake.ca`, ou un export expurgé avec nom de ressource, état/heure du dernier déploiement, branche et SHA réellement servis, domaines apex/www, logs build/start/runtime, DNS/TLS. Ne pas fournir les valeurs des secrets. Ensuite relever présence des paramètres nécessaires sans valeur, PostgreSQL/migrations, preuve d’une sauvegarde restaurable et plan de rollback; puis vérifier SHA, routes et assets en HTTPS.
2. **Réconciliation Git** : responsable dépôt doit convenir du point d’intégration, comparer le diff complet, réconcilier en premier `docs/BLOCAGES.md` et `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`, traiter les éventuels conflits de code, préserver les deux historiques et relancer CI. PR à laisser ouverte et brouillon jusqu’à revue complète et approbation explicite.
3. **Comptes marchands** : lecture propriétaire requise pour Clover Online Ordering NDG et Saint-Léonard, Uber Eats Manager pour les deux magasins, DoorDash Merchant Portal NDG (`27510307`). Vérifier catalogue, mapping, options, prix, taxes, horaires et zones. Ne pas activer DoorDash Saint-Léonard (`33596565`) sans décision explicite.
4. **Décisions du propriétaire** : arbitrer périmètre menu (10/16/198 entrées historiques), emplacements (NDG + Saint-Léonard ou Hochelaga aussi), horaires et prix de cueillette; fournir recettes, portions, ingrédients, allergènes, approbations juridiques/confidentialité et photos officielles. Ne rien extrapoler.
5. **Google Drive** : connecteur re-vérifié : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun document Drive lu ou écrit; aucune synchronisation effectuée. Prochaine action : administrateur doit activer le connecteur et autoriser le dossier officiel Nutrition Shake; ensuite seulement relire les sources et mettre à jour la note Drive.

### Statut et non-actions
- **EN COURS — NON FINALISÉ — pas de preuve 100 % LIVE.** Les deux CI actuelles sont vertes, mais le domaine sert encore la page d’attente, la PR est divergente/non fusionnable et l’accès Coolify/production manque.
- Aucun email ou brouillon, achat, commande, paiement, réservation, approbation ou partage de données personnelles; aucun secret consulté, aucune modification Coolify/Clover/Uber Eats/DoorDash/DNS/DB LIVE; aucun merge ni déploiement.


## Contrôle de continuité — 11 décembre 2026 — 13 h 31 HNE

### État GitHub avant cette nouvelle mise à jour documentaire
- `main` relu : `78f741ad4217b48ef2fd9433436b70c266add963`; `feat/clone-pppmtl` relu : `edf16f12628da2ad449fec60607c87988bb67a0d`.
- PR #3 : `open`, `draft=true`, `merged=false`, `mergeable=false`, base/merge base `663624a702378cabce588712f187544ee8a40141`; 90 commits, 765 fichiers changés.
- Comparaison `main` → branche PR au contrôle pré-écriture : `diverged`, 90 commits en avance et 11 en retard. Ce décompte évolue d’un commit sur chaque branche lors de la présente écriture documentaire; recalculer le nombre sur les nouvelles têtes. Ne pas fusionner ni forcer l’update branch.

### CI sur les têtes pré-écriture
- `main` `78f741ad4217b48ef2fd9433436b70c266add963` : run Finalisation CI #70 / `48843796927`, événement `push`, terminé `success`, job `build` vert : https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48843796927
- PR head `edf16f12628da2ad449fec60607c87988bb67a0d` : run Nutrition Shake CI #144 / `48843803189`, événement `push`, terminé `success`; job Typecheck/lint/tests/build et job PostgreSQL schema/tenant isolation verts : https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48843803189
- Aucun run distinct d’événement `pull_request` n’a été retourné pour le SHA PR vérifié; #144 est un run `push`. Les résultats CI isolés ne sont pas une preuve LIVE.

### Retest public de la racine et limites des routes
- GET de `https://nutrishake.ca/` relu : titre « Nutrition Shake », sous-titre « Salades protéinées et options santé — Montréal », texte « Notre nouveau site arrive bientôt » et CTA « Voir le menu et commander » vers ON2GO. La nouvelle application de la PR ne sert pas la racine publique lors du contrôle : https://nutrishake.ca/
- Le lecteur web ne peut pas ouvrir `/healthz`, `/menu/` ni `/robots.txt`; ne pas interpréter une erreur du lecteur comme un code HTTP 404 ou 5xx. Aucun SHA d’application n’est exposé.
- Le point d’accès GitHub Deployments n’a pas pu être récupéré avec l’interface/API disponible dans cette session. Aucun identifiant de déploiement, SHA LIVE, ressource Coolify ou log production n’est confirmé. Les workflows GitHub lus sont CI/build/test isolés, pas un pipeline de déploiement Coolify.

### Blocages et action attendue
1. **Opérateur Coolify (P0)** : fournir l’URL de l’instance et la lecture autorisée de la ressource qui sert `nutrishake.ca`, ou un export expurgé indiquant nom de ressource, dernier état/date de déploiement, branche et SHA réellement servis, domaines apex/www, journaux build/start/runtime et informations DNS/TLS. Aucune valeur secrète. Ensuite vérifier la présence des noms de variables requises sans valeurs, PostgreSQL et migrations, sauvegarde restaurable et rollback; puis faire les GET HTTPS de la racine, `/healthz`, routes essentielles et assets en corrélant le SHA.
2. **Responsable Git** : réconcilier les branches à partir de leur base commune `663624a...`, comparer le diff complet et préserver les deux historiques. Réconcilier d’abord `docs/BLOCAGES.md` et `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`, puis résoudre les éventuels conflits code et rerun CI. PR à garder ouverte et en brouillon jusqu’à revue et approbation explicite.
3. **Propriétaire / comptes marchands** : accès lecture requis à Clover Online Ordering NDG et Saint-Léonard, Uber Eats Manager deux vitrines, DoorDash Merchant Portal NDG (`27510307`). Vérifier mapping, catalogue, modificateurs, prix, taxes, horaires et zones. Ne pas activer DoorDash Saint-Léonard (`33596565`) sans décision expresse. Matt doit arbitrer menu (10/16/198), établissements (NDG + Saint-Léonard ou Hochelaga aussi), heures et prix pickup, puis fournir recettes, portions, ingrédients/allergènes approuvés, validations légales et photos officielles.
4. **Google Drive** : vérification du connecteur : `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. Aucun document Drive lu ou écrit et aucune synchronisation effectuée. L’administrateur doit activer le connecteur et donner accès au dossier officiel; ensuite lire les fichiers sources et seulement alors actualiser la note Drive.

### Statut / non-actions
- **EN COURS — NON FINALISÉ — aucune preuve 100 % LIVE.** CI #70/#144 vertes aux SHA pré-écriture, mais racine publique toujours en attente, PR divergente/non fusionnable et production non observable.
- Aucun email ou brouillon, achat, commande, paiement, réservation, partage ou approbation de données personnelles; aucun secret consulté, aucune action sur Coolify, marketplaces, DNS ou DB LIVE; aucun merge ni déploiement.


## Reprise autonome — contrôle de 11 décembre 2026 — 17 h 57 HNE

### Têtes GitHub, PR et divergence
- Références relues avant cette note : `main` `888eafec743fece69ce870fb14ff7361a9c86ce0`; `feat/clone-pppmtl` `28787a8f4f8ac8e28b00723a4dcab3ba3b965e7b`.
- PR #3 : `open`, `draft=true`, `merged=false`, `mergeable=false`, état GitHub `dirty`; base `663624a702378cabce588712f187544ee8a40141`; 91 commits, 765 fichiers modifiés.
- Comparaison `main...feat/clone-pppmtl` : `diverged`, 91 commits PR en avance et 12 en retard; merge base `663624a702378cabce588712f187544ee8a40141`. Les deux chemins documentaires modifiés des deux côtés depuis la base sont `docs/BLOCAGES.md` et `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`. Cela ne constitue pas une liste exhaustive des conflits de code; réconcilier et examiner le diff complet avant fusion. Aucun merge ni update forcé.

### CI — têtes exactes avant la présente note
- `main` `888eafec743fece69ce870fb14ff7361a9c86ce0` : Finalisation CI run #71, ID `48848396342`, événement `push`, terminé `success`; le job `build` a réussi. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48848396342
- `feat/clone-pppmtl` `28787a8f4f8ac8e28b00723a4dcab3ba3b965e7b` : Nutrition Shake CI run #145, ID `48848401945`, événement `push`, terminé `success`; les jobs « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation » ont réussi. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48848401945
- Recherche d'événement `pull_request` pour le SHA PR exact : aucun run distinct retourné. Le run #145 est un run `push`, pas une exécution `pull_request`. La CI utilise des services isolés/éphémères et ne prouve pas le comportement en production.

### Preuve publique LIVE — GET en lecture seule
- Consultation de `https://nutrishake.ca/` à 17 h 57 HNE : titre « Nutrition Shake », sous-titre « Salades protéinées et options santé — Montréal », message exact « Notre nouveau site arrive bientôt. » et CTA « Voir le menu et commander » vers ON2GO. La racine publique sert donc encore la page d'attente, pas la nouvelle application de la PR. Source publique : https://nutrishake.ca/
- Lecteur web : `/healthz`, `/menu/` et `/robots.txt` non accessibles. Ce sont des erreurs du lecteur, pas des codes HTTP confirmés; aucun SHA d'application n'est exposé.
- Aucun accès Coolify, état du déploiement, SHA LIVE, journal runtime, base de production, sauvegarde restaurable ou rollback vérifiable. Les workflows lus sont CI/build/tests isolés; aucun workflow Coolify de déploiement n'est défini dans les YAML examinés. Cela n'exclut pas un déploiement manuel externe; cela signifie qu'aucun déploiement vérifiable n'est prouvé.
- Le lecteur GitHub Deployments/API Deployments reste indisponible dans cette session; aucun objet/identifiant de déploiement n'a été confirmé.

### Google Drive — état confirmé
- Connecteur Google Drive : `DISABLED_BY_ADMIN`, politique d'installation `NOT_AVAILABLE`, `installed=false`.
- Aucun document source Drive n'a pu être lu ni aucune note modifiée. Aucune synchronisation Drive n'est revendiquée.
- Action exacte : administrateur de l'organisation doit activer le connecteur Google Drive et donner accès au dossier officiel Nutrition Shake. Ensuite, relire les originaux suivants avant de modifier toute note Drive : « Blocages et décisions », catalogue maître, feuille Clover « articles à ajouter », registre des liens marchands, fiches d'adresses/heures, approbations juridiques et photos.

### Actions attendues — Matt / opérateur
1. **Opérateur Coolify (P0)** : envoyer l'URL de l'instance Coolify et accorder un accès strictement lecture à la ressource qui sert `nutrishake.ca`, ou fournir un export expurgé mentionnant nom de ressource, état/date du dernier déploiement, branche et SHA réellement servis, domaines apex/www, logs build/start/runtime et état DNS/TLS. Ne jamais mettre les valeurs de secrets dans GitHub ou les notes.
2. **Après accès Coolify** : vérifier les noms/présence des variables requises sans afficher leurs valeurs, l'existence du PostgreSQL LIVE et l'état des migrations; récupérer une preuve de sauvegarde restaurable, documenter rollback; puis GET HTTPS de la racine, `/healthz`, routes essentielles et assets, et faire correspondre le SHA servi au candidat validé.
3. **Responsable Git** : réconcilier explicitement `main` et `feat/clone-pppmtl` depuis la base commune `663624a...`; traiter d'abord `docs/BLOCAGES.md` et `docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md`, préserver les ajouts propres aux deux côtés, examiner le diff entier (91 commits / 765 fichiers) et relancer CI. Laisser la PR ouverte et draft jusqu'à revue et approbation explicite.
4. **Matt — décisions métier** : trancher le périmètre (10 items ON2GO, 16 éléments fiche de marque, ou 198 fiches du catalogue générique); confirmer les emplacements actifs (NDG et Saint-Léonard seulement ou Hochelaga également); arbitrer les horaires officiels contradictoires et la règle de prix de cueillette. Fournir une fiche approuvée pour chaque plat (recette, portions, ingrédients, allergènes), photos officielles et validations juridique/confidentialité.
5. **Accès marchands** : propriétaire accorder lecture à Clover Online Ordering NDG et Saint-Léonard, Uber Eats Manager des deux magasins, DoorDash Merchant Portal NDG (`27510307`). Valider catalogue, options, prix, taxes, heures et zones; ne pas activer DoorDash Saint-Léonard (`33596565`) sans accord explicite. Aucun accès n'a été obtenu.
6. **Drive admin** : activer le connecteur et octroyer le dossier officiel; seulement alors relire et synchroniser les notes Drive.

### Statut / non-actions
- **EN COURS — NON FINALISÉ — pas de preuve 100 % LIVE.** CI #71 et #145 vertes sur les têtes vérifiées avant cette note, mais la racine sert la page d'attente, la PR est divergente/non mergeable, et Coolify/production non observables.
- Aucun email ni brouillon, aucun achat/commande/paiement/réservation, aucune donnée personnelle approuvée ou partagée, aucun secret consulté, aucun changement Coolify/marketplaces/DNS/DB LIVE, aucun merge ni déploiement.

## Correction majeure — preuve publique et divergence de catalogue — 11 décembre 2026 — 18 h 02 HNE

### Correction du constat public antérieur
- Les notes précédentes indiquaient encore que la racine publique était une page d'attente. Ce constat est remplacé par la vérification du 11 décembre 2026 à 17 h 57–18 h 02 HNE : https://nutrishake.ca/ sert maintenant un site Nutrition Shake avec menu, cueillette/livraison, liens de commande externes et deux emplacements marqués ouverts.
- Racine : « Découvrez 193 articles du menu », « Cueillette Livraison », 17 catégories affichées; Notre-Dame-de-Grâce et Saint-Léonard sont annoncés « Ouvert ». L'aperçu incorporé affiche toutefois « Aperçu de l'app web · contenu démo ». Source : https://nutrishake.ca/
- Route /order accessible en lecture seule, titre « Order online | Nutrition Shake — Pickup & Delivery », en-tête « Commander NDG », choix cueillette/livraison, 17 catégories, catégorie Desserts avec 16 articles et prix visibles. Le panier affiché est vide (0 article / 0,00 $). Aucun article ajouté, aucun checkout engagé, aucun ordre ni paiement testé.
- Le site affiche NDG, 6280 Av Somerled, H3X 2B6; Saint-Léonard, 5839 rue Jean-Talon E, H1S 1M4; les deux sont affichés 11 h–23 h tous les jours. La racine n'affiche plus la page d'attente observée aux contrôles précédents.

### Le contenu public ne correspond pas aux deux états de référence du dépôt
- main : data/catalogue.json contient 198 items / 19 catégories; data/company.json énumère NDG, Saint-Léonard et Hochelaga.
- feat/clone-pppmtl actuelle : src/config/brands.ts configure 10 références Clover Nutrition Shake (6 salades protéinées et 4 références végétarien/breuvages). src/data/menu.ts limite les articles vendus à ces références; locationIds reste NDG seulement et menuLocationIds permet la consultation de référence à Saint-Léonard. src/config/locations.ts définit 2 cuisines; Saint-Léonard est menuScope: not-published et ordering.direct=false. Ne pas affaiblir ces protections sans vérification Clover propre à la cuisine.
- Site public : 193 articles / 17 catégories, dont poulet frit, ailes/croquettes, trios, pizza, doubles pizzas, promotions, sous-marins, poutines, casse-croûte, pita/wrap/assiettes, salades, mexicain, pâtes, desserts, breuvages et extras.
- Ainsi, 193/17 LIVE n'est ni 198/19 de main, ni le menu de 10 références configuré dans la PR actuelle. Les routes publiques /order et les composants d'accueil correspondent à la structure de l'application PR (src/routes/order.tsx et src/routes/index.tsx), mais le catalogue public n'est pas celui filtré par le code PR actuel. Le site peut provenir d'une révision antérieure, d'un dérivé ou d'un autre artefact de déploiement. Ne pas attribuer le LIVE à un SHA Git précis sans preuve.
- README PR précise que la racine doit servir l'application Nitro de la PR #3 et que /healthz doit exposer service=nutrishake et un SHA de 40 caractères. Le handler src/routes/healthz.ts renvoie status=ok, service=nutrishake et le SHA de build ou SOURCE_COMMIT. Les lecteurs web utilisés ne parviennent pas à ouvrir /healthz; aucune réponse JSON ni aucun SHA LIVE n'a donc été lu. Cela ne prouve pas un HTTP 404/5xx.
- La racine publique est accessible et sert le nouveau site, mais la révision servie, l'alignement du catalogue et le comportement du paiement LIVE ne sont pas certifiés.

### Horaires et vitrines marchandes — constats publics du contrôle
- Site direct : NDG et Saint-Léonard affichent 11 h–23 h tous les jours.
- Uber Eats NDG : https://www.ubereats.com/ca-fr/store/nutri-shake-ndg/WPKg3anaWiehMNhYpS4Y-Q affiche le commerce « Nutri Shake (NDG) », la plage 16 h 30–03 h 15 et « Livraison non disponible » dans ce contexte de consultation. La page explique aussi qu'il faut saisir une adresse pour connaître la disponibilité; ne pas interpréter ce message comme une indisponibilité universelle.
- DoorDash NDG 27510307 : https://www.doordash.com/fr-CA/store/27510307/ affiche « Marque virtuelle », une note 2,9/5 (10+), des catégories de menu génériques et les plages 00 h 00–02 h 35 et 11 h 00–23 h 05. Ceci diverge des heures du site et de la nature de restaurant revendiquée dans les sources de marque. La classification « marque virtuelle » doit être vérifiée/corrigée par le propriétaire ou le marchand, pas par inférence.
- La présence des liens Uber Eats/DoorDash sur le site ne prouve pas que le mapping SKU, les prix/options, les horaires et le rayon de livraison soient exacts pour toutes les adresses et cuisines.

### État GitHub/CI au contrôle de 18 h 02 HNE (avant cette nouvelle note)
- main : 8bb674fc6ef4a93493eeccceb82b708e0183fcfb, Finalisation CI run #72 / 48893800042, événement push, terminé success; job build réussi. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48893800042
- feat/clone-pppmtl : 3836ffbda68e59f3e8459bcb7db26aaa56f4385c, Nutrition Shake CI run #146 / 48893804124, événement push, terminé success; jobs Typecheck/lint/tests/server build et PostgreSQL schema/tenant isolation réussis. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48893804124
- Aucun run distinct de type pull_request retourné pour le SHA PR exact; #146 est un run push.
- PR #3 reste open, draft=true, merged=false, mergeable=false, 92 commits et 765 fichiers modifiés. Comparaison main → branche PR : diverged, branche PR en avance de 92 et en retard de 13; merge base 663624a702378cabce588712f187544ee8a40141. Les deux fichiers communs à traiter en premier restent docs/BLOCAGES.md et docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md; le diff code complet doit être revu.

### Blocages exacts et actions requises
1. Opérateur Coolify — SHA LIVE (P0) : fournir l'URL Coolify et lecture autorisée de la ressource qui sert nutrishake.ca, ou un export expurgé indiquant le nom de ressource, dernier déploiement/heure, branche et SHA réellement servis, domaines apex/www, logs build/start/runtime, DNS/TLS. Ne pas partager les secrets. Lire ensuite https://nutrishake.ca/healthz directement depuis l'environnement d'exécution et enregistrer la réponse status/service/commit; SHA attendu de 40 caractères. Comparer avec main, la tête PR et les révisions candidates historiques, puis corriger l'artefact déployé après approbation.
2. Matt — validation du catalogue officiel : décider explicitement entre 10 références brandées de la PR, les 193 items actuellement visibles, les 198 items du catalogue maître main (et l'ancien décompte de 16 sur la fiche marque). Fournir le registre des produits approuvés/prix/options/photos et confirmer que chaque item générique (pizza, poulet, poutine, pâtes, etc.) appartient réellement au menu Nutrition Shake. Aucun menu ne doit être extrapolé ni conservé seulement parce qu'il apparaît LIVE.
3. Matt — emplacements : confirmer si Hochelaga est fermé/retiré ou si l'établissement reste à représenter. main garde trois entrées (NDG, Saint-Léonard, Hochelaga); la PR et la page publique actuelle en annoncent deux. Produire la confirmation propriétaire pour les fiches et canaux externes.
4. Matt — heures officielles : confirmer 11 h–23 h tous les jours, ou autre plage approuvée, pour chaque cuisine. Opérateur comptes marchands : une fois la décision reçue, mettre à jour Uber Eats NDG et DoorDash NDG, vérifier Uber Eats Saint-Léonard et le mode cueillette/livraison par adresse, et confirmer que la fiche DoorDash n'est plus classée « Marque virtuelle » si ce n'est pas voulu. Ne pas extrapoler la disponibilité d'après une seule adresse de livraison.
5. Clover / commande directe / base LIVE : donner accès lecture à Clover Online Ordering NDG et Saint-Léonard; vérifier les produits, modificateurs, prix, taxes, inventaire et configuration du checkout. Saint-Léonard reste lecture seule/non vendable directement dans le code PR jusqu'à preuve Clover propre à cette cuisine. Confirmer l'état PostgreSQL/migrations et les variables requises par nom/présence sans dévoiler les valeurs; fournir preuve de sauvegarde restaurable et plan de rollback. Aucun test de commande, paiement ou checkout n'a été effectué ici.
6. Réconciliation Git : le responsable dépôt doit aligner le déploiement sur une révision approuvée, réconcilier les historiques et résoudre les conflits en commençant par les deux documents communs, préserver les changements des deux côtés, examiner les 765 fichiers de PR, puis relancer CI et valider. PR reste ouverte/brouillon; aucun merge ni déploiement effectué ici.
7. Google Drive : connecteur toujours DISABLED_BY_ADMIN / NOT_AVAILABLE, installed=false. Aucun fichier Drive lu ou écrit. Administrateur doit activer Google Drive et accorder le dossier officiel; ensuite seulement relire les sources et actualiser les notes. Aucune synchronisation Drive revendiquée.

### Non-actions et statut
- EN COURS — NON FINALISÉ — site public disponible, mais pas de preuve 100 % LIVE end-to-end ni de SHA de production. La page d'attente antérieure est remplacée par un nouveau site public; toutefois son catalogue 193/17 est incohérent avec les deux références actuelles du dépôt, les plateformes externes affichent d'autres heures/statuts, et le SHA LIVE, le checkout/DB/rollback restent non vérifiés.
- Aucun email ou brouillon, achat, commande, paiement, réservation, test de checkout, approbation ou partage de données personnelles; aucun secret consulté, aucune modification Coolify/marketplace/DNS/DB LIVE, aucun merge ou déploiement.
## Audit technique final de la voie de commande — 11 décembre 2026 — 18 h 06 HNE

### Clarification du bandeau « contenu démo »
- La racine publique comporte une section AppPreview. Dans le code PR, src/components/home/app-preview.tsx est un **aperçu illustratif d'un téléphone** qui alterne entre quatre écrans (order/menu/customize/cart); la mention « Aperçu de l'app web · contenu démo » est attachée à cette section de présentation. Elle ne suffit donc pas à conclure que toute la racine ou la route /order est une démo. Elle ne prouve pas non plus que le backend d'ordre soit configuré.
- Le site public réel expose /order avec 17 catégories et produits/prix. Le panier relu était vide (0 / 0,00 $); aucune ligne n'a été ajoutée, aucun checkout lancé, aucune commande/paiement envoyé.
- La racine indique aussi que les récompenses ne sont pas encore disponibles/accumulées et que l'inscription n'est pas disponible; les achats de cartes-cadeaux en ligne ne sont pas encore offerts.

### Résultats du contrôle du code PR exact (pas une lecture des secrets de production)
- src/lib/customer/repositories.ts fixe explicitement `backendEnabled = false`. Les repositories auth/customer/addresses/favorites renvoient `code: unavailable`; le compte TAKATAK, les adresses et les favoris ne sont donc pas activés dans le code PR actuel. Ceci est indépendant de la voie invité/checkout.
- src/lib/security/order-access.server.ts active les reçus invités uniquement si `PPP_ORDER_ACCESS_SECRET` a au moins 32 caractères; `placeOrder` refuse avant création d'ordre si `orderAccessConfigured()` est faux, avec `provider_unavailable`. Aucune valeur ni présence réelle n'a été inspectée dans Coolify.
- src/lib/integration/providers/clover/config.server.ts n'autorise le Hosted Checkout de production que si le stockage PostgreSQL durable (`DATABASE_URL`) et le jeton REST Clover (`CLOVER_API_TOKEN` ou alias `CLOVER_API_KEY`) sont présents, puis exige aussi le mapping Clover de la cuisine, `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY` et `CLOVER_WEBHOOK_SECRET`. Ces variables sont citées ici par leur nom uniquement; leurs valeurs n'ont pas été lues.
- src/lib/orders/orders.functions.ts refuse `placeOrder` quand la clé de signature des reçus est absente. src/lib/orders/order-service.ts refuse si le mapping fournisseur est absent, si l'adapter Clover n'est pas configuré ou si la sauvegarde durable échoue; le chemin marque alors l'essai `FAILED` au lieu de prétendre qu'une commande existe.
- src/lib/integration/providers/clover/orders.ts implémente bien un Hosted Checkout Clover séparé : il reprice le panier depuis l'inventaire Clover en direct puis demande une session Clover et redirige vers le paiement hébergé. Ne pas confondre ce chemin spécifique avec paymentServiceFor(): le service générique authorize/capture/refund du dépôt reste inactif et retourne `payment_unavailable`.
- GET `/api/public/clover-menu` est conçu pour exposer seulement le menu Clover public; le code retourne HTTP 503 « Live Clover menu unavailable » si l'inventaire Clover ne peut pas être lu. Le lecteur web n'a pas réussi à ouvrir cette route dans cette reprise; aucun statut HTTP ni contenu d'inventaire LIVE n'est confirmé.
- `/healthz` doit exposer `status=ok`, `service=nutrishake` et un commit SHA de 40 caractères. Le lecteur web n'a pas pu obtenir la réponse JSON; aucun SHA LIVE n'est confirmé.
- src/config/integration-locations.ts active Clover seulement pour NDG; les mappings commencent avec `providerLocationId=null` et le fournisseur Saint-Léonard est Food Hub sans code de site configuré. src/config/locations.ts fixe Saint-Léonard en référence/non publié et `ordering.direct=false`; src/data/menu.ts limite `locationIds` à NDG et l'affichage de référence à NDG + Saint-Léonard. Ne pas déverrouiller Saint-Léonard avant un vrai mapping Clover/merchant propre.
- Le décompte source PR : src/data/catalog.generated.ts déclare 17 catégories générées; src/config/brands.ts configure 10 IDs Clover alimentaires uniques pour Nutrition Shake (ne pas compter le Google CID comme produit); src/data/menu.ts filtre les items sur ces IDs. Le site public annonce néanmoins 193 items/17 catégories; main détient 198 items/19 catégories. Le SHA publié n'est donc pas relié à une preuve du catalogue approuvé actuellement filtré.

### Réconciliation de faits publics à confirmer
- Uber Eats NDG affiche l'adresse 6280 Avenue Somerled, code postal H4B 2V5, et des heures 16 h 30–03 h 15. La page publique nutrishake.ca et le fichier canonique du projet indiquent H3X 2B6 et 11 h–23 h; confirmer le code postal et les heures avec Matt/opérateur avant toute correction marchande.
- DoorDash NDG 27510307 affiche « Marque virtuelle », note 2,9/5 (10+) et plages 00 h 00–02 h 35 ainsi que 11 h 00–23 h 05. Le propriétaire doit confirmer l'identité de marque et l'horaire correct; le marchand corrige ensuite le portail. Ne pas modifier sans mandat d'accès marchand et approbation propriétaire.
- La page d'accueil dit 193 articles, /order expose 17 catégories et l'app Aperçu de téléphone est une simulation; la route /order affiche aussi l'option téléphone, mais seule une recette de checkout autorisée en sandbox/credentials vérifiées pourra établir la capacité de passer une vraie commande. Aucun test de checkout, carte, Interac ou demande de paiement n'a été réalisé.

### Action opérateur — ordre précis de prérequis non secrets
1. Donner un accès de lecture Coolify à la ressource du domaine ou un export expurgé (resource/deployment/time/branch/served SHA/domains/logs/DNS/TLS).
2. Depuis l'environnement de déploiement, relever la réponse JSON de /healthz (status/service/commit) et GET /api/public/clover-menu (code HTTP, date/cache, nombre d'items/catégories, disponibilité); ne copier ni tokens ni variables secrètes.
3. Dans le coffre, vérifier seulement la présence booléenne des paramètres PPP_ORDER_ACCESS_SECRET (longueur requise 32+ sans exposer sa valeur), DATABASE_URL, CLOVER_MERCHANT_ID, CLOVER_ECOMM_PRIVATE_KEY, CLOVER_WEBHOOK_SECRET, CLOVER_API_TOKEN/CLOVER_API_KEY, et l'environnement Clover (sandbox/production). Valider rôle PostgreSQL limité, migrations 0001–0003, outbox/idempotency, et preuve de sauvegarde-restauration/rollback.
4. Tester le flux seulement en sandbox/merchant test sans débit réel : lire le menu Clover, comparer le snapshot, vérifier taxes/options, créer une session test et le webhook idempotent; ne jamais initier un ordre/checkout LIVE sans autorisation distincte.
5. TAKATAK doit livrer les APIs identité/customer avant de changer `backendEnabled=false`; ne pas créer un store local Nutrition Shake pour contourner cette architecture.

### Statut et non-actions
- La présence d'une interface publique avec menu et panier ne certifie pas l'ordre payé/la transmission en cuisine. Code PR: comptes client désactivés; Checkout NDG dépend du secret de reçu, de PostgreSQL durable et des paramètres Clover; l'endpoint de menu LIVE et /healthz n'ont pas livré de preuve dans cette lecture.
- **EN COURS — NON FINALISÉ — site public disponible, CI #73/#147 à contrôler sur les commits documentaires, catalogue LIVE non aligné et intégrations/checkout LIVE non prouvés.**
- Aucun courriel ou brouillon, achat, commande, paiement, panier, checkout, réservation, approbation ou partage de données personnelles; aucun secret lu; aucune action Coolify, marketplace, DNS, DB LIVE, merge ou déploiement.
## Contrôle actualisé et attestation d'opérateur — 12 décembre 2026, 15 h 34 HNE

### Vérification publique LIVE — lecture fraîche du 12 décembre
- Racine https://nutrishake.ca/ lue le 12 décembre : titre « Nutrition Shake : salades protéinées à NDG | Commander »; message « Découvrez 193 articles du menu »; 17 catégories; commandes cueillette/livraison; deux emplacements (NDG et Saint-Léonard) affichés ouverts.
- /order est accessible en suivant le lien « Commander en cueillette » de la racine (https://nutrishake.ca/order). Page « Commander NDG », 17 catégories, catégorie Desserts avec 16 articles et prix, choix Cueillette/Livraison; le panier affiché reste à 0 article / 0,00 $. La page précise aussi que la cuisine prend les commandes par téléphone. Aucun article ajouté, aucun formulaire envoyé, aucun checkout ou paiement engagé.
- Le site affiche NDG au 6280 Av. Somerled, Montréal, QC H3X 2B6 et Saint-Léonard au 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4; son pied de page publie 11 h–23 h tous les jours pour les deux.
- Les récompenses sont encore annoncées comme en préparation; aucun point ne serait accumulé et l'inscription n'est pas disponible. Les achats de cartes-cadeaux en ligne ne sont pas encore disponibles.
- /healthz et /api/public/clover-menu n'ont toujours pas fourni de réponse au lecteur web. /robots.txt et /sitemap.xml non plus. Aucune donnée HTTP fiable, aucun status/service/commit et aucun SHA LIVE de 40 caractères ne sont donc confirmés. Les erreurs de lecture ne sont pas assimilées à des HTTP 404/503.

### Plateformes externes — observation fraîche
- Uber Eats NDG https://www.ubereats.com/ca-fr/store/nutri-shake-ndg/WPKg3anaWiehMNhYpS4Y-Q affiche « Nutri Shake (NDG) », 6280 Avenue Somerled, Montréal, NAMER H4B 2V5, et 16 h 30–03 h 15. Le site officiel affiche H3X 2B6 et 11 h–23 h. Uber indique « Livraison non disponible » dans le contexte de cette lecture et demande d'entrer l'adresse; sa FAQ confirme que la disponibilité varie selon l'adresse. Ne pas généraliser ce message à toutes les adresses.
- DoorDash NDG https://www.doordash.com/fr-CA/store/27510307/ affiche Nutrition Shake, une note publique 2,9/5 (10+), la classification « Marque virtuelle », des catégories de menu et les horaires 00 h 00–02 h 35 et 11 h 00–23 h 05. Ce sont des informations visibles côté client; elles ne valident pas le mapping ou les droits du compte marchand.
- Ces informations restent à réconcilier avec les décisions du propriétaire. Ne pas corriger les vitrines, les heures, le code postal ou les données de marque sans validation de Matt et accès marchand autorisé.

### Alignement du catalogue et de la configuration — toujours bloquant
- LIVE public annonce 193 articles / 17 catégories.
- main conserve data/catalogue.json à 198 articles / 19 catégories et data/company.json conserve Hochelaga en plus de NDG/SL.
- La PR actuelle limite les articles Nutrition Shake vendables aux 10 identifiants Clover configurés dans src/config/brands.ts et filtrés par src/data/menu.ts. La PR configure deux établissements; Saint-Léonard reste une vue de référence, non publiable/non vendable en direct dans le code actuel. Le menu public 193/17 n'est donc démontré comme correspondant ni au 198/19 de main ni aux 10 articles configurés dans la PR.
- Le fait que /order soit accessible prouve l'existence d'une interface de menu publique, pas le déploiement d'un SHA connu, la conformité du catalogue approuvé, la création de commande durable, le paiement Clover ou la transmission à la cuisine.

### État GitHub/CI et limites de preuve
- main : SHA eecbe92e1b1ae65d5057c4314175332f475f9c6d; Finalisation CI #74, run 48895122820, événement push, conclusion success; job build success. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48895122820
- feat/clone-pppmtl : SHA c5d4b1e816149e69f573d2dc64431e1723dc6afa; Nutrition Shake CI #148, run 48895129719, événement push, conclusion success; jobs Typecheck/lint/tests/server build et PostgreSQL schema/tenant isolation tous deux success. https://github.com/takatakca/NUTRISHAKE.CA/actions/runs/48895129719
- Recherche des runs du SHA exact de la branche PR avec événement pull_request : aucun run distinct retourné. Le run #148 est un push.
- PR #3 demeure open, draft=true, merged=false, mergeable=false, état GitHub dirty; 94 commits en avance, 15 en retard; 765 fichiers modifiés; base commune 663624a702378cabce588712f187544ee8a40141. Aucun merge n'a été fait.
- L'API GitHub disponible dans cette session refuse la lecture des endpoints Deployments et Pages; aucun outil Coolify n'est disponible. Aucune preuve de déploiement, branche/SHA servie ou journal de runtime n'a donc été obtenue. Ne pas inférer que l'un des deux HEAD est LIVE.

### Google Drive — blocage d'administration, aucune synchronisation
- Recherche d'intégration du 12 décembre : Google Drive plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7 reste status=DISABLED_BY_ADMIN, installation_policy=NOT_AVAILABLE, installed=false. Aucun outil Drive opérationnel n'est exposé à cette session.
- Aucune note source Drive n'a été lue, ajoutée, signée ou relue. **Aucune synchronisation Drive n'est revendiquée.**
- Action requise de l'administrateur de l'organisation : activer ce connecteur et permettre son installation, puis autoriser le dossier officiel Nutrition Shake au compte opérateur. Après activation, relire les sources maîtres avant toute mise à jour, recopier l'annexe et l'attestation, puis rouvrir et vérifier le contenu exact des documents Drive.

### Actions externes exactes
1. **Matt — vérité métier :** décider et signer le menu officiel (10 articles PR, 193 LIVE, 198 de main ou autre inventaire approuvé); confirmer que chaque catégorie/plat appartient réellement à Nutrition Shake. Confirmer les deux emplacements vs Hochelaga, l'adresse/code postal exacts de NDG, les heures de chaque cuisine, et si la catégorie DoorDash « Marque virtuelle » est voulue. Fournir recettes, portions, ingrédients, allergènes, photos officielles et approbations juridiques/confidentialité.
2. **Opérateur Coolify — SHA LIVE :** fournir URL de l'instance et accès strictement lecture à la ressource du domaine, ou un export expurgé (nom resource, date/état dernier deploy, branche et SHA réellement servis, domaines apex/www, logs build/start/runtime et détails DNS/TLS). Aucun secret dans GitHub ni dans les notes.
3. **Opérateur — contrôles serveur :** depuis runtime Coolify, récupérer /healthz (status, service, commit) et /api/public/clover-menu (status HTTP, timestamp/cache, comptage, source/inventory). Vérifier seulement la présence booléenne des variables, jamais leurs valeurs : PPP_ORDER_ACCESS_SECRET (32+), DATABASE_URL, CLOVER_MERCHANT_ID, CLOVER_ECOMM_PRIVATE_KEY, CLOVER_WEBHOOK_SECRET, CLOVER_API_TOKEN ou CLOVER_API_KEY, CLOVER_ENV. Vérifier rôle PostgreSQL limité, migrations 0001–0003, sauvegarde restaurable, idempotence/outbox et rollback.
4. **Clover — test sans débit :** vérifier accès de lecture à Clover NDG et Saint-Léonard, produits, prix, options, taxes, inventaire et mappings. Faire les tests seulement sur sandbox/merchant test. NDG est l'unique cuisine mappée à Clover dans le code courant; Saint-Léonard doit rester direct=false/not-published jusqu'à preuve marchande dédiée. Pas de commande/paiement LIVE sans autorisation distincte.
5. **Opérateur marketplaces :** après validation écrite de Matt, relire Uber Eats Manager des deux cuisines et DoorDash Merchant Portal NDG 27510307; corriger horaires, adresse, mapping SKU/prix/options, livraison et présentation de marque. Ne pas activer DoorDash Saint-Léonard 33596565 sans décision explicite de Matt.
6. **Responsable Git :** réconcilier explicitement main et feat/clone-pppmtl; commencer par docs/BLOCAGES.md et docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md, préserver les ajouts uniques, examiner le diff complet (765 fichiers), exécuter la CI sur la branche intégrée et faire une revue propriétaire. Conserver la PR ouverte/brouillon tant que les conflits et décisions ne sont pas réglés.
7. **Administrateur Google Drive :** lever DISABLED_BY_ADMIN/NOT_AVAILABLE, autoriser le connecteur et le dossier; ensuite lire, mettre à jour, signer textuellement et relire les notes Drive avant de revendiquer une synchronisation.

### Signature / attestation d'opérateur
**Signataire déclaré : Taktak — opérateur de reprise, sous l'autorité permanente de Matt.**
**Date de l'attestation : 12 décembre 2026, 15 h 34 HNE.**
**Attestation :** cette annexe consigne les vérifications publiques, GitHub et de code effectuées pour cette reprise, les écritures documentaires ci-présentes, les lectures post-écriture et les limites explicites indiquées ci-dessus. Cette signature textuelle est une attestation d'opération demandée; elle ne prétend pas être une signature numérique qualifiée ou une approbation métier de Matt.
**Portée cryptographique :** l'API de commit GitHub disponible ici ne prend pas de champ de signature GPG/SSH. L'inspection des commits parents a montré verification.verified=false, raison unsigned. Le bloc ci-dessus ne transforme pas ces commits en commits cryptographiquement vérifiés. Une signature GitHub « Verified » exige qu'un signataire autorisé utilise sa propre clé GPG/SSH et pousse un commit signé; aucune clé privée n'a été fournie ou consultée ici.

### Statut et non-actions
- **EN COURS — NON FINALISÉ — le site public est accessible; aucune preuve 100 % LIVE de SHA et de commande payée/durable/transmise en cuisine.** Le menu public reste désaligné avec les référentiels; les plateformes externes ont des incohérences; Coolify, PostgreSQL LIVE, secrets, webhook, sauvegarde/restore/rollback et compte Drive restent non vérifiés ou bloqués.
- Aucun courriel ni brouillon, achat/abonnement, panier modifié, commande, paiement, checkout, réservation, partage de donnée personnelle ou secret consulté. Aucun changement Coolify, marketplace, DNS ou DB LIVE; aucun merge ou déploiement. Les domaines inntime.ca et Délices d'Aden n'ont pas été consultés ni modifiés.
 
## Correction of public status — 2026-12-14
The earlier sentence in this runbook saying the public root “still displays the holding page” is historical and superseded. The latest accessible public-reader snapshot on 2026-12-14 shows a live Nutrition Shake-branded homepage and /order page (193 menu items / 17 categories). However, the public pages surface chicken-and-fries combo packs, pizza, sub sandwiches, poutine, shawarma and other mixed-cuisine products while the brand description focuses on protein salads, vegetarian meals and drinks. This is an actual customer-facing brand/catalogue mismatch to resolve with Matt; no catalogue changes were made.
The latest public-root copy is stamped as crawled two days earlier by the reader, and the reader could not access /healthz or /api/public/clover-menu. Therefore do not interpret page visibility as live uptime, deployment identity or Clover availability. The build-time health endpoint only returns a release SHA when a valid SOURCE_COMMIT/GITHUB_SHA/git HEAD was injected; verify exact SHA through the authorized Coolify operator. The clover-menu source deliberately returns HTTP 503 when live inventory cannot be fetched.
Reference: https://nutrishake.ca/ and https://nutrishake.ca/order (14 Dec reader pass).
