# Nutrition Shake — P0 deployment and access runbook
Date: 2026-12-11 (America/Toronto)
Project: https://github.com/takatakca/NUTRISHAKE.CA
Target branch: `feat/clone-pppmtl` (PR #3, draft; do not merge until release approval and all acceptance checks pass)

## 1. Current prepared code (not LIVE)

- Two-kitchen menu filtering is now aligned: the ten configured Nutrition Shake menu items and the existing two-salad offer are selectable for NDG and Saint-Léonard in the candidate build.
- Selecting a restaurant now synchronizes the menu-location ID and the restaurant-location ID, including old saved browser sessions.
- Saint-Léonard remains marketplace/phone-only: its direct Clover checkout is disabled; DoorDash is not advertised while its config remains `live: false`; Uber Eats and phone ordering are shown as location options. The cart does not pretend to transfer its items into Uber Eats.
- The Careers page describes role areas only, not active vacancies. The Franchise page is an exploratory inquiry page, is marked `noindex,follow`, and makes no offer, territory, price or earnings claims.
- Both inquiry forms only prepare a `mailto:` draft after the visitor's explicit action. The application itself sends no email.
- Privacy and data-request pages are rewritten for Nutrition Shake in French and English. They avoid unsupported fixed deletion/retention deadlines and describe the role of third-party ordering platforms.
- Homepage/menu metadata are location-neutral for Montréal; sitemap includes Careers and privacy/data-request pages but excludes the `noindex` Franchise page; location Restaurant JSON-LD contains the confirmed 11:00–23:00 weekly hours.
- CI coverage has been expanded for location menu parity, location-specific checkout capability, no Hochelaga publication while its status is unresolved, and public-page/privacy/careers/franchise SEO assertions.

**Important release qualification:** menu parity in the candidate code is a software configuration decision, not independent proof that every configured item is enabled/available/priced identically in both Clover kitchens. Validate the actual inventory snapshot and ordering capability at Saint-Léonard before enabling live direct sale or claiming inventory parity.

## 2. Coolify / hosting access required (P0: temporary homepage)

Current public behavior: `https://nutrishake.ca/` still displays the holding page. No production deployment SHA for PR #3 is established.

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
| Menu | Each visible item exists and is orderable at the selected kitchen; correct Clover snapshot | Candidate code ready; merchant verification pending |
| Uber Eats / DoorDash | Correct store identity, catalogue, hours and location-specific availability | Blocked: merchant consoles |
| Clover | Correct NDG menu/price/options; no Saint-Léonard direct checkout | Candidate code guarded; merchant verification pending |
| SEO | sitemap, robots, canonical, metadata and JSON-LD pass local CI | Candidate code; production proof pending |
| Privacy/legal | French/English content approved by legal/privacy owner | Draft wording updated; legal approval pending |
| Mobile/accessibility/performance | CI browser checks plus independent Lighthouse and target viewport/keyboard checks | CI pending; LIVE measurements pending |
| Backup/rollback | Backup, restore evidence and rollback owner recorded | Blocked: Coolify/DB access |

Manual browser retests must stop before any order submission, payment redirect confirmation, charge, booking, or purchase. Do not use a live customer address as a synthetic delivery test; use an owner-authorized test address where allowed.

## 7. Explicit non-actions

No email or draft was sent or created. No merchant platform, Coolify setting, DNS, production database, secret, payment, order or purchase was changed. No merge, deployment, destructive action, reset or logout was performed.

## 8. Completion rule

Status remains **EN COURS — NON FINALISÉ** until the target Coolify deployment is proven, the P0 address/menu/hour decisions are verified and merchant listings corrected, the Drive originals have been read and notes synchronized, and all post-deploy non-transactional checks pass. The candidate CI alone is not a 100% LIVE certification.