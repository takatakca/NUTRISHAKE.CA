# Blocages et décisions en attente — Nutrition Shake (nutrishake.ca)

Mis à jour : 2026-12-05 — signé Taktak.

## 🔴 Geste de Matt requis

| Code | Sujet | Ce qu'il faut |
|---|---|---|
| NS-01 | Heures : conflit de sources | COMPANY-INFORMATION v3 (fichier maître) : 11:00–23:00 pour Nutrition Shake NDG. Les fiches d'annuaire du Drive indiquent NDG 16:00–03:00 et Saint-Léonard 10:00–23:00. Le site suit le fichier maître. **Confirmer.** |
| NS-02 | Hochelaga 3583 rue Sainte-Catherine E | Le fichier « Blocages » du Drive dit « déménagement 3583 → 5839 partout ; 3583 en PAUSE », mais COMPANY-INFORMATION v3 liste encore Hochelaga. Le site affiche les 3 emplacements du fichier maître. **Garder ou retirer Hochelaga du site ?** |
| NS-03 | Code postal Hochelaga | README disait H1W 3E4 ; fichier maître et fiche annuaire disent H1W 2E6. README corrigé vers le fichier maître. **Confirmer H1W 2E6.** |
| NS-04 | Périmètre du menu | La règle dit « catalogue maître v3 seulement » : le site publie les 198 fiches (pizzas, poutines, tacos, salades, etc.), comme le flux Google Merchant déjà produit. Aucun frappé/shake propre à la marque n'y figure. **Confirmer que le site Nutrition Shake montre tout le catalogue ou un sous-ensemble.** |
| NS-05 | Frappés « Attack », rafraîchissements, limonade, chocolat froid | Ils existent seulement dans la feuille Drive « Clover — articles à ajouter » (2026-12-05), prix lus sur l'ANCIEN menu en ligne O'Œuf, hors catalogue v3, deux lignes marquées « VÉRIFIER » (mûre petit = grand = 3,99 $). **Non publiés** sur le site : ajout seulement sur ordre de Matt avec prix confirmés. |

## 🟡 En attente d'un tiers / d'un dossier

| Code | Sujet | État |
|---|---|---|
| NS-10 | Déploiement | Coolify bloqué tant que le serveur n'est pas rétabli (Contabo, ticket 16240531435). Rien n'est déployé. |
| NS-11 | Snippet fraude « appel en cours » | Paquet 18/18 détenu par Taktak ; fichier nutrishake.ca introuvable dans le Drive. Dépôt prévu : `snippets/appel-en-cours.html` (injecté automatiquement sur connexion / paiement / confirmation de commande). Le site actuel n'a aucune de ces pages. |
| NS-12 | Photos officielles | Exports Canva finis (bannière jaune + titre) non disponibles dans cette session (aucune image copiée ni inventée). Le site fonctionne sans images. |
| NS-13 | Liens de commande DoorDash / Uber | Registre des liens vérifiés non lu : `data/order-links.json` est à `null`, les boutons restent masqués. Seul le téléphone +1 450-999-4999 est proposé. |
| NS-14 | Prix de base des fiches à formats | Ex. Pizza Napolitaine : base 10,00 $ + formats 10"/12"/14". Lu tel quel du catalogue ; à confirmer que la base représente bien un format réel (Bambino ?). |
| NS-15 | Commande en ligne propre au site | Non construite (pas de déploiement, pas de test possible en LIVE, aucun paiement). Schéma PostgreSQL prêt dans `db/schema.sql`. |

## 🟢 Fait
Dépôt lu, catalogue v3 converti (198 fiches, 19 catégories, vérifié), site statique de 6 pages, tests (5/5), notes.


## Mise à jour d'audit — 2026-12-10 17:00 EST
- Google Drive indisponible sur le compte Free; ne pas utiliser de données Drive non lues.
- Le dépôt possède deux pistes non convergées : `main` (site statique/catalogue 198 articles) et PR #3 `feat/clone-pppmtl` (refonte restaurant, brouillon non fusionné). La PR reste ouverte et non fusionnée; CI PR du commit `f16941fe9b0568296bd3fe78c9be94d29dad8b7a` réussie sur les deux jobs.
- `main` : correction responsive appliquée au lien d'aide mobile dans `scripts/build-site.mjs` (commit `a0e43a99a426faeecb520a2d5d3cdf503e1b6b66`). CI run `48656704262` en cours au dernier contrôle; ne pas déclarer le défaut corrigé tant que le parcours navigateur n'est pas vert.
- Source de marque publique récente : `https://www.pppmtl.com/marques/nutrishake` présente le menu restaurant (salades, trio, sous-marin, tacos, eau, Diet Pepsi) et des frappés/rafraîchissements/limonade/chocolat froid avec prix; elle ne donne pas de valeurs nutritives, recettes détaillées ou allergènes. À confirmer avant de remplacer le catalogue v3.
- Conflit d'heures : le fichier maître `COMPANY-INFORMATION.md` indique Nutrition Shake NDG 11 h–23 h; la page de marque publique affiche NDG 16 h–3 h et Saint-Léonard 11 h–23 h, Hochelaga sur appel. STOP : demander à Matt l'arbitrage avant modification. Les heures ne doivent pas être devinées.
- NS-16 toujours bloqué : cuisine/fabricant doit fournir portions, fiches nutritionnelles, ingrédients et allergènes approuvés. Aucune donnée ne peut être extrapolée des concurrents ou du menu seul.
- Le livrable doit être confirmé : site de restaurant/menu ou fiche nutritionnelle de produit emballé. Les sources actuelles identifient un restaurant, pas un shake emballé distinct.
- Production : domaine `nutrishake.ca` ne montre pas la refonte PR; Coolify/Contabo ticket `16240531435` toujours non résolu dans les preuves accessibles. Aucun déploiement, SHA LIVE, accès aux secrets/DB/SMTP de production, transaction réelle, backup/rollback ou test de restauration confirmé.
- Statut : **EN COURS — NON FINALISÉ**. Courriel de clôture non envoyé.


## Résultat de correction responsive — 2026-12-10 17:01 EST
- La correction de `#site-help` mobile est validée par CI main run `48656704262` : **SUCCESS**, y compris Browser journey checks desktop et mobile (390×844). Build, tests, syntaxe, smoke HTTP isolé et PostgreSQL TLS isolé réussis.
- La page publique `https://nutrishake.ca/` consultée aujourd'hui présente toujours un site « nouveau site bientôt » et le lien ON2GO; pas de déploiement du nouveau site.
- Statut global inchangé : EN COURS — NON FINALISÉ, car PR #3 non fusionnée, données nutritionnelles absentes, conflits opérationnels et déploiement/production non vérifiés.


## Audit de finalisation — 2026-12-10 17:21 EST
- `main` commit observé `91d82782ec56acb09995d67147d6be3e7f5f29db` : CI run `48658653863` verte, y compris Browser journey desktop/mobile, build, tests et PostgreSQL TLS isolé.
- PR #3 `feat/clone-pppmtl` : tête observée `fd5ae095667d29dccfe505f2f61340da8b22c90c`, toujours brouillon/non fusionnée; CI run `48660178679` verte sur les deux jobs.
- Domaine `https://nutrishake.ca/` : HTTP 200 mais page d'attente « Notre nouveau site arrive bientôt », `noindex, follow`, renvoi ON2GO. Aucun SHA LIVE confirmé.
- Coolify/Contabo : app liée au domaine, branche, SHA déployé, état du ticket `16240531435`, backup et rollback restent non confirmés. Blocage de déploiement non levé.
- Benchmark 10 décembre : Mandy's (salade personnalisée Uber Eats 10 $, bol protéiné 21 $, signatures 16–25 $); concurrence locale visible : Green Glow, SmoothiesGo, Lucy's Salad Bar, Mandy's Westmount et HEAL Wellness. Différenciation possible : salades protéinées abordables et disponibilité tardive seulement après arbitrage des heures. Voir la relève `docs/REPRISE-2026-12-10.md`.
- À ne pas publier avant décision/source : heures (11 h–23 h dans COMPANY-INFORMATION v3 vs 16 h–3 h sur la page de marque NDG), périmètre emplacements, 10 produits de marque vs 198 fiches catalogue générique, règle de cueillette, six boissons candidates et prix, social/Google, juridique, photos et données NS-16.
- Sécurité : anneau anti-rejeu webhook process-local dans `src/lib/integration/core/webhook-security.ts`; l'idempotence durable transactionnelle reste requise avant paiement LIVE. `assetlinks.json` pointe `com.pppmtl.montrealhub`, package à confirmer.
- Aucun secret de production, aucune connexion DB/SMTP/Clover LIVE, aucun test de transaction réelle, aucune restauration/rollback certifiés. Pas de fusion ni de déploiement.
- Statut : **EN COURS — NON FINALISÉ**.


## Relevés historiques du candidat TanStack

Les constats du 6 au 10 décembre 2026 qui suivent concernent la refonte ouverte dans la PR nº 3. Les choix de catalogue et de publication demeurent soumis à la décision de Matt.

Mis à jour : 2026-12-06 — signé Taktak.

Le site est maintenant une **copie conforme du code de pppmtl.com** (TanStack Start, Clover, PostgreSQL), avec le nom, le logo-marque, les textes, le menu et les données de Nutrition Shake seulement. Ce qui est vérifié est en bas (« Vérifié »). Ce qui reste dépend d'un geste de Matt ou d'un tiers.

## 🔴 Geste de Matt requis

| Code | Sujet | Ce qu'il faut |
|---|---|---|
| NS-01 | Heures | Appliqué : 11 h–23 h, tous les jours, NDG et Saint-Léonard (directive de Matt ; 16 h–3 h = PPP NDG seulement). Les fiches d'annuaire du Drive disent encore NDG 16:00–03:00 / SL 10:00–23:00. **Confirmer que ces fiches sont à corriger.** |
| NS-02 | Hochelaga | Retiré du site (directive : seulement NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E). Le slug Uber Eats de Saint-Léonard contient encore « hochelaga » : c'est le vrai lien du marché, non modifiable de notre côté. |
| NS-03 | Ramassage ×1,15 vs « succursale = affiche » | La règle de Matt dit ramassage ×1,15 ; le fichier « Blocages » du Drive dit succursale = prix affiché (×1,15 seulement pour le ramassage Uber). Le site affiche le prix Clover (= affiche v3, vérifié) en cueillette directe et le ×1,20 existe seulement côté plateformes. **Trancher.** |
| NS-04 | Périmètre du menu | Appliqué : le site ne montre que les 10 plats de la marque (5 salades, Trio #18, sous-marin végétarienne, tacos haricots noirs, eau, Diet Pepsi), tous avec photo Clover réelle. Les 198 fiches du catalogue v3 incluent des plats PPP (pizza, poulet frit…). **Confirmer le sous-ensemble.** |
| NS-05 | Frappés, rafraîchissements, limonade | Non publiés : prix lus sur l'ancien menu O'Œuf, hors catalogue v3. Ajout seulement sur ordre de Matt avec prix confirmés. |
| NS-06 | Comptes sociaux, fiche Google NDG, avis | Aucun compte vérifié pour la marque : tout est à `null` et masqué (jamais ceux de PPP). Seule la fiche Google de Saint-Léonard (CID) est connue. **Fournir les URL réelles.** |
| NS-07 | Pages franchise / carrières | Copiées de PPP (structure). Le texte ne fait plus mention de pizza/poulet mais l'offre franchise de Nutrition Shake n'est pas documentée. **Confirmer ou retirer ces deux pages.** |
| NS-08 | Mentions légales (privacy / data-deletion) | Noms remplacés (nutrishake.ca, Nutrition Shake) ; l'exploitant reste Quadro Holdings Ltée comme dans la copie. **Faire valider le texte juridique.** |

## 🟡 En attente d'un tiers / d'un dossier

| Code | Sujet | État |
|---|---|---|
| NS-10 | Déploiement | Coolify bloqué tant que le serveur n'est pas rétabli (Contabo, ticket 16240531435). Rien n'est déployé : le « LIVE » n'est donc pas atteint. Build de production `NITRO_PRESET=node-server` vérifié localement. |
| NS-11 | Snippet fraude « appel en cours » | Paquet 18/18 détenu par Taktak ; fichier nutrishake.ca introuvable dans le Drive. À injecter sur connexion / paiement / confirmation (pages existent maintenant dans le clone). |
| NS-12 | Photos officielles | Photos de plats Clover réelles utilisées partout. Aucune photo de devanture ni d'équipe de la marque : celles de PPP ont été retirées. Exports Canva non accessibles. |
| NS-13 | Liens de commande | Uber Eats et DoorDash NDG, Uber Eats Saint-Léonard : repris de la fiche de marque du dépôt ; DoorDash Saint-Léonard marqué non actif. Non retestés en direct. |
| NS-14 | Variables d'environnement | Clover, base PostgreSQL (Coolify), secrets : à fournir au déploiement. `.env.example` renommé ; les noms de variables `PPP_*` sont ceux du code et restent. |
| NS-15 | Application mobile | `public/.well-known/assetlinks.json` garde le package `com.pppmtl.montrealhub` (application partagée). |
| NS-16 | Valeurs nutritives | Concurrent Booster Juice : calories/protéines par produit. Aucune donnée nutritive pour nos plats : à fournir par la cuisine avant tout affichage (rien d'inventé). |

## 🟢 Vérifié (2026-12-06)

- `bun run typecheck` 0 erreur ; `bun run lint` 0 erreur ; `bun run test` 282 réussis, 14 ignorés ; `bun run build` OK.
- Serveur de production lancé localement : accueil, menu, /offers, /rewards, /order, /contact, /about, /locations(/ndg, /saint-leonard), /support, /careers, /franchise, /gift-cards, /around-the-web, /llms.txt, /sitemap.xml répondent 200 ; aucun « PPP », pizza, poutine, boisson, O'Crêpe, 6284 dans le texte visible ; téléphone (450) 999-4999 partout.
- Tests ajoutés : adresses, heures 11 h–23 h, téléphone, « breuvage » jamais « boisson », aucune trace d'une autre marque.

## Mise à jour 2026-12-10
CI vert (2 jobs) sur la PR #3. Liste exacte des blocages Matt : voir docs/NOTES-2026-12-10.md. Site public non déployé.

## Rapprochement des branches du 10 décembre 2026, 18 h 35 HNE

La branche de travail reprend main be5f84b3 comme second parent. Les notes du 9 et du 10 décembre restent dans docs. Les sources de la version statique sont isolées sous reference/static-v3. La refonte conserve son domaine, ses deux cuisines et sa sélection existante, sans arbitrer les prix ni étendre les ventes. Les preuves antérieures de main se trouvent dans [la relève](REPRISE-2026-12-10.md) et dans [le registre historique des blocages](https://github.com/takatakca/NUTRISHAKE.CA/blob/be5f84b3e20e1baa56550b508a5649442ff9656f/docs/BLOCAGES.md).

- NS-10. Contabo a confirmé le 3 novembre le fonctionnement réseau de la machine sans valider ses données. Le billet 16240531435 a été fermé le 6 novembre faute de réponse. Le rattachement du domaine à l’application Coolify, la révision déployée et la restauration restent à démontrer.
- NS-13. L’URL Uber Eats de Saint-Léonard utilise désormais le nom de ce quartier. La vérification des trois liens figure dans la relève du 10 décembre. Aucun lien actif DoorDash à Saint-Léonard.
- Paiements. La note antérieure sur la mémoire seule ne décrit pas le parcours Clover de production. Dans src/lib/integration/providers/clover/webhook.ts, le chemin durable traite le reçu avec PostgreSQL. En production sans stockage durable, la réponse est HTTP 503. Le registre en mémoire sert de repli hors production.
- Le 10 décembre, les deux hôtes du domaine servent encore le même HTML d’attente. La refonte n’est pas certifiée en production. Aucune commande réelle, aucun paiement ni envoi externe. Avis de clôture NON ENVOYÉ.
- Tests supplémentaires en cours sur la branche. Trois notifications Clover simultanées suivies d’une rediffusion sont simulées. Pour Interac, le correctif met en attente un avis de règlement BMO dont le montant est absent, incohérent, non entier en cents ou exprimé dans une devise autre que CAD. Le fonctionnement réel reste à certifier.

### Liens et formulaires de la refonte, 10 décembre 2026

- NS-15. Aucune délégation Android pour la version candidate tant que Matt ne confirme pas le nom de paquet et les empreintes de signature. Le fichier public répond avec la liste vide. L’ancienne déclaration est conservée à l’identique dans docs/android/assetlinks.pending.json, hors des ressources servies. Ne la restaurer que si elle est autorisée pour nutrishake.ca.
- NS-07 et NS-08 restent ouverts. Les formulaires Carrières et Franchise préparent un courriel local et laissent l’utilisateur ouvrir le brouillon. Le bas de page renvoie aux documents existants de confidentialité et de suppression, dont la validation reste à faire. Aucun nouvel abonnement ni envoi automatique.
- Les deux cuisines conservent leur horaire configuré. Les pages de détail utilisent le même composant que l’accueil. Un restaurant actif sans commande directe propose ses options locales. La page publique actuelle n’a pas été modifiée.


## Suivi PR / cadrage — 2026-12-10, 18 h 50 HNE
- La note docs/SCOPE-CLARIFICATION-2026-12-10.md est publiée dans cette branche et sur main. Les preuves identifient une franchise restaurant avec menu et frappés servis au comptoir; elles ne démontrent aucun produit retail emballé avec SKU/GTIN, NFP fabricant, formule, ingrédients complets ou allergènes.
- État PR #3 : ouverte, brouillon, non fusionnée, mergeable=true; head 98c550ba3b53ffb1247b7ca1e4bf7985fb01edc2, base be5f84b3e20e1baa56550b508a5649442ff9656f. Ne pas confondre CI verte et approbation de fusion.
- CI précédente au head 826a997 : tous les tests et deux jobs réussis, dont le contrôle de contact/formulaires sur desktop/mobile et la suite PostgreSQL. Nouveaux workflows déclenchés sur 98c550b (48676066434, 48676075817) encore en file au dernier contrôle.
- Le domaine public affiche encore la page d'attente et le lien ON2GO. Aucun SHA de la PR confirmé LIVE; /healthz et routes applicatives ne sont pas validés sur le domaine.
- Contabo/ticket 16240531435 : fermeture le 2026-11-06 faute de réponse; rétablissement réseau confirmé seulement. Coolify application/domain binding, SHA et restauration restent à confirmer par accès autorisé.
- Le code Clover exige un stockage PostgreSQL durable en production et retourne 503 s'il n'est pas configuré. La mémoire est sandbox-only; aucune preuve d'une DB de production connectée.
- Drive inaccessible sur ce compte Free. Pas de synchronisation Drive.
- Aucun secret de production, paiement, achat, commande, fusion, déploiement ou email. État : non finalisé.

## Relance du 10 décembre 2026 — 18 h 50 HNE
- Note probante de cadrage ajoutée : docs/SCOPE-CLARIFICATION-2026-12-10.md (aussi présente sur la branche PR). Les sources identifient une franchise restaurant; elles ne démontrent aucun produit retail emballé avec SKU/GTIN, NFP fabricant, formule, ingrédients complets ou allergènes.
- PR #3 demeure open, draft=true, merged=false, head 98c550ba3b53ffb1247b7ca1e4bf7985fb01edc2, base be5f84b3e20e1baa56550b508a5649442ff9656f. Les runs PR 48675643786 et 48675636766 sur le head précédent 826a997 sont verts sur les tests, lint, typecheck, build, contrôles navigateur de formulaire et PostgreSQL; la documentation ajoutée au head 98c550b a déclenché deux nouvelles runs encore en file au dernier contrôle.
- https://nutrishake.ca/ vérifié à 18 h 49 HNE : la page racine affiche encore « Notre nouveau site arrive bientôt » et le lien ON2GO. La refonte PR n'est pas démontrée en production. Les chemins /healthz, /menu/, /robots.txt ne sont pas accessibles via le lecteur web courant; les erreurs du lecteur ne sont pas assimilées à des codes HTTP.
- Le ticket Contabo 16240531435 est documenté fermé le 2026-11-06 faute de réponse après confirmation réseau le 2026-11-03. Le statut de l'application Coolify, l'association DNS/host, la branche/SHA déployée et la restauration restent à identifier directement par un accès autorisé.
- Correction sécurité : le code Clover exige PostgreSQL durable pour le chemin de paiement en production et retourne 503 si DATABASE_URL manque; la mémoire est réservée au sandbox. Aucune DB de production n'a été testée ou certifiée.
- Arbitrages Matt nécessaires : 10 vs 16 vs 198 entrées de menu, Hochelaga vs 2 cuisines, heures et prix pickup. NS-16 (recettes/portions/ingrédients/allergènes par plat) reste à obtenir. Ne rien inventer.
- Drive indisponible sur le compte Free; pas de synchronisation Drive. Aucun paiement, achat, commande, fusion, déploiement ou courriel de fin. Statut global non finalisé.


### NS-17 — Prix de trois tacos aux haricots noirs, 10 décembre 2026

Le [catalogue maître v3](https://docs.google.com/document/d/1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww/edit?usp=drivesdk&ouid=108479586114715400999&rtpof=true&sd=true) et reference/static-v3/data/catalogue.json donnent 3,89 $ pour un taco, 9,67 $ pour trois en succursale et 11,60 $ pour trois sur les plateformes. Le fichier src/data/clover/inventory.snapshot.json, extrait du 29 octobre, affiche 3,89 $ plus 7,50 $ pour trois, soit 11,39 $ et un écart de 1,72 $ au comptoir. Vérifier dans le compte marchand actuel l’article 9VT50FXQ4RFA6, le groupe N3C7C0C4376MM et le choix KCT7TDAPGYYB4. Aucun prix Clover n’a été modifié.

Le filtre commun au navigateur et au calcul serveur écarte ce choix si son total de base diffère de 967 cents. Il ne réécrit aucun montant. Le taco à l’unité et les autres produits conservent leurs options. Un ancien panier contenant le choix en écart doit être refusé. Vérifier le tarif direct avec Matt, puis actualiser l’extrait Clover et les tests avant réouverture du format. Les deux autres ensembles de variantes contrôlés concordent avec le prix en succursale du catalogue, soit cinq grandes salades et le sous-marin de 14 pouces. Les dix prix de base correspondent également.

## Reprise — 11 décembre 2026 (candidate head e1eec907)

- Le candidat CI e1eec907978e90069f0fa76b604178ba1cf8bba2 est vert sur push et PR : build Nitro, TypeScript, lint, tests sécurité/commandes/marque/intégrations, navigateur desktop/mobile et PostgreSQL CI isolé. PR #3 reste draft/open/unmerged.
- Modèle menu : NDG seul dans `locationIds` (autorisation serveur de vendre). Saint-Léonard est affiché dans `menuLocationIds` comme référence uniquement; `price`, `compareAtPrice` et `modifierGroups` sont retirés, CTA lecture seule, aucune ligne n'est ajoutée au panier; offre tarifée NDG uniquement. Search/deep-link/panier respectent ce périmètre. N'affaiblir pas le validateur serveur.
- Page d'attente nutrishake.ca toujours publique. Aucun Coolify SHA LIVE identifié.
- ON2GO publie NDG 16–3 et Saint-Léonard 9–21; pppmtl.com/marques/nutrishake publie Saint-Léonard 11–23; Uber Eats SL indique 11–23 mais la livraison n'est pas disponible pour l'adresse testée. Les catalogues varient (ON2GO 10, page de marque 16 dont 6 sur appel, Uber Eats des catégories génériques). Corriger uniquement via les consoles marchandes après vérification propriétaire.
- Hochelaga reste non publié jusqu'à décision formelle. Uber Eats Manager (2 magasins), DoorDash Merchant Portal (NDG), Clover Online Ordering (NDG), Coolify et accès secrets/DB/backup/rollback restent manquants.
- Google Drive est `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`; notes Drive non lues/non écrites. Faire activer le connecteur par l'administrateur avant synchronisation.
- Aucun email/draft envoyé ou créé, aucune commande/achat/paiement/réservation, aucun merge, déploiement, DNS, base LIVE, reset ou suppression.
- Statut : **EN COURS — NON FINALISÉ — aucun 100 % LIVE**.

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

## Addendum de reprise — contrôle public et connecteur Drive — 2026-12-14 03:14 America/Toronto

- Contrôle du lecteur public de `https://nutrishake.ca/` : le snapshot accessible affiche 193 articles et 17 catégories; les raccourcis et plats mis en avant comprennent poutine, poulet frit, pizza, sous-marins, shawarma/taouk, burger, quesadillas et tacos. Le pied de page présente toutefois Nutrition Shake comme une offre de salades et repas légers/protéinés, avec sous-marin végétarien, tacos aux haricots noirs, frappés et rafraîchissements. Deux emplacements sont affichés (NDG et Saint-Léonard) et le pied de page annonce 11 h–23 h. L'écart de marque/catalogue est confirmé dans la présentation publique, sans que sa cause (catalogue multi-marques, mapping erroné ou snapshot périmé) soit prouvée.
- Le lecteur public indique que le snapshot racine a été collecté environ deux jours avant ce contrôle. Les accès lecteur aux routes `/order`, `/healthz` et `/api/public/clover-menu` ont échoué sans statut HTTP exploitable. Ne pas en déduire que le serveur est hors ligne; SHA servi, disponibilité runtime et inventaire LIVE demeurent non vérifiés.
- Recherche des connecteurs effectuée : Google Drive retourne exactement `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun outil Drive utilisable n'est exposé. **Blocage exact : le connecteur Google Drive est désactivé par l'administrateur et sa politique d'installation est indisponible.** Aucun fichier Drive lu/écrit ni synchronisation effectuée.
- Prochaines étapes indépendantes : obtenir de Matt une liste maître approuvée des SKU/catégories/prix/variantes Nutrition Shake et les décisions sur chaque plat hors marque; faire vérifier le mapping Clover NDG par un opérateur marchand autorisé; obtenir de l'opérateur Coolify un export strictement expurgé des secrets (service, dépôt, branche, SHA servi, état/timestamps et logs redacted) et la preuve /healthz; faire réactiver Google Drive par l'administrateur puis accorder l'accès au dossier officiel. Aucune altération de catalogue/production n'est autorisée avant ces preuves et décisions.
- Aucun panier, article, commande, paiement, achat, courriel, accès aux secrets ni changement DNS/production. Statut : **EN COURS — NON FINALISÉ**.


## Complément de contrôle PR #3 — revue formelle et événement CI — 2026-12-14 03:18 America/Toronto

- API GitHub PR #3 : ouverte, brouillon, non fusionnée; head `ede3b12636214cf2392de6add311e10bc13321aa`; 766 fichiers, 72 487 ajouts, 68 suppressions; comparaison `main...feat/clone-pppmtl` divergée (98 commits ahead / 19 behind, merge-base `663624a702378cabce588712f187544ee8a40141`). La valeur API courante `mergeable` a été retournée `null` sur une relecture; ne pas l'interpréter comme autorisation de merge.
- API des revues : `reviews=[]` (aucune review formelle APPROVE/CHANGES_REQUESTED/COMMENT) et `review_threads=[]` (aucun fil de review inline). Le flux de conversation comporte des notes historiques, mais celles-ci ne remplacent pas une approbation de code.
- Runs filtrés sur le SHA exact `ede3b12636214cf2392de6add311e10bc13321aa` : événement `pull_request` = aucune exécution; événement `push` = run #49231810277, conclusion `success`. Le run vert est une validation sur push et ne doit pas être présenté comme une validation déclenchée par PR ni comme une revue propriétaire.
- Action nécessaire : demander au mainteneur/reviewer mandaté de lire intégralement les 766 fichiers et de laisser une approbation formelle après arbitrage des divergences et du menu; ne pas passer la PR en Ready, fusionner ou déployer à partir de la CI push seulement.
- Pas de commentaire, review, demande de reviewer, approbation, changement de statut ou fusion ajoutés par cette reprise. Aucun email, achat, commande, paiement, secret ou changement de production.


## Reprise successor slot 15/15 — contrôles indépendants 7 à 11 — 2026-12-14

Claim / périmètre : Nutrition Shake est revendiqué comme seul projet de cette reprise, successeur du fil « Reprendre Nutrition Shake », slot 15/15. Aucun fil parallèle n'a été créé. Opérateur déclaré : Taktak sous l'autorité permanente de Matt. Cette annexe est une attestation textuelle, pas une signature numérique GitHub ni une approbation métier de Matt.

### Cycles 7–8 — GitHub, PR, queue et CI par SHA
- Dépôt public takatakca/NUTRISHAKE.CA, non archivé, main par défaut. Avant la présente annexe, main = ff5eb0c8d5367ce047dfc708648bcaaa66269ad2; feat/clone-pppmtl = ede3b12636214cf2392de6add311e10bc13321aa; feat/site-v1 = 1f8b0a71829f2c6f77b81f2c17083aa976c9b484.
- PR #3 reste open, draft=true, merged=false, mergeable=false; head exact ede3b12636214cf2392de6add311e10bc13321aa; 98 commits, 766 fichiers, 72 487 ajouts / 68 suppressions. Compare main...feat/clone-pppmtl = diverged, 98 ahead / 28 behind, merge-base 663624a702378cabce588712f187544ee8a40141. Le compare endpoint ne fournit que jusqu'à 300 fichiers; le nombre total de 766 provient de la fiche PR. Aucun merge, rebase, force-push ou mise à jour de la branche PR.
- API des reviews : zéro review formelle; API des commentaires de revue inline : zéro. Les 10 commentaires conversationnels de l'issue/PR ne constituent pas une approbation de code. PR #2 fusionnée le 2026-12-06. Issues énumérées par l'API : #1 fermée « Not planned », #2 PR fusionnée, #3 PR ouverte; aucun autre ticket autonome ouvert n'a été trouvé.
- CI du SHA main ff5eb0c8d5367ce047dfc708648bcaaa66269ad2 : Finalisation CI #87 / run 49244241926, push, completed/success; job build et toutes les étapes finies en success : build, tests, vérifications de syntaxe, smoke HTTP isolé sans identifiants LIVE, PostgreSQL/TLS jetable et navigateur.
- CI du SHA PR ede3b12636214cf2392de6add311e10bc13321aa : Nutrition Shake CI #152 / run 49231810277, push, completed/success; les deux jobs terminés en success : typecheck/lint/tests/build Nitro et PostgreSQL schema/tenant isolation avec rôle limité, commandes Clover/courier-dispatch sur base jetable. Recherche du même SHA avec event=pull_request : aucun run. Combined status GitHub pour les deux SHA : tableau vide; la preuve est le détail des Actions runs/jobs, pas un status combiné.
- Ces tests sont exclusivement des ressources de test isolées. Ils ne valident ni Coolify, ni la base LIVE, ni Clover marchand, ni une commande réelle, ni le SHA réellement servi.

### Cycle 9 — surfaces publiques et destinations
- Snapshot public du 2026-12-14 : https://nutrishake.ca/ accessible et porte 193 articles / 17 catégories. Le lien Commander ouvre https://nutrishake.ca/order; le panier reste vide. Produits/raccourcis visibles : combos de poulet, pizzas, sous-marins, poutines, shawarma/taouk, quesadillas, tacos, etc., alors que le texte de marque décrit salades protéinées, options végétariennes et breuvages. Écart client de marque/catalogue confirmé; cause racine non prouvée.
- Uber Eats NDG consulté depuis le lien public : 6280 Avenue Somerled, code postal H4B 2V5 et heures 16 h 30–03 h 15; site/registre projet : H3X 2B6 et 11 h–23 h. DoorDash NDG store 27510307 affiche « Marque virtuelle », 2,9/5 (10+) et des plages visibles différentes. Données publiques côté client seulement; aucune console marchand n'a été ouverte.
- Direct reader open de /healthz, /api/public/clover-menu, /sitemap.xml et /robots.txt ne donne pas de réponse exploitable. Aucun code HTTP, payload ou SHA de production ne peut être inféré. Aucun HTTP 503 Coolify n'a été observé. Le code candidat de clover-menu retourne la chaîne de réponse « Live Clover menu unavailable » avec HTTP 503 si fetchLiveInventory() ne retourne pas d'inventaire; cela décrit le code, pas une réponse LIVE reçue.

### Cycle 10 — contrôle source security / SEO / accessibilité / performance
- Main static builder scripts/build-site.mjs SHA 86fdb647ea3e520d98cf3f2d55e2384653bd8332 : échappement HTML des valeurs dynamiques; canonical, meta description, robots, Open Graph title/description/type, JSON-LD Restaurant, génération robots.txt et sitemap.xml. Le template Open Graph inspecté ne fournit pas og:image. Les routes robots/sitemap n'ont pas été validées via le lecteur public.
- Accessibilité source : html lang=fr-CA, lien « Aller au contenu », nav aria-label, main tabindex=-1, labels de formulaires/champs, focus-visible, rôles status et états aria pour les contrôles observés. Pas de scan WCAG/axe ni test au lecteur d'écran.
- Server statique main server/index.mjs SHA 6f85c934667166c644de34d16db8ea6599e8b4b7 : X-Content-Type-Options nosniff, Referrer-Policy no-referrer, X-Frame-Options DENY; méthodes GET/HEAD seulement, garde-fou chemin hors racine et délai requestTimeout 15 s. Aucun CSP/HSTS n'apparaît dans ce fichier précis; les éventuelles couches edge/proxy et en-têtes LIVE ne sont pas vérifiés.
- Candidat PR : healthz.ts renvoie status/service/commit selon SHA de build ou SOURCE_COMMIT valide; commentaire source précise qu'un 200 prouve la disponibilité du handler, pas Clover. public/clover-menu.ts n'expose que données de menu publiques; réponse 503 prévue si inventaire absent. locations.ts conserve Saint-Léonard menuScope not-published et ordering.direct=false; menu.ts fixe locationIds=[NDG], n'affiche pas de prix ni de modificateurs empruntés à Saint-Léonard. integration-locations.ts laisse les providerLocationId, foodhub refs et cloverMerchantId à null tant que non vérifiés.
- Performance : builder statique, CSS inline et scripts différés; aucune mesure Lighthouse, Core Web Vitals, taille réseau ou TTFB n'a été faite. Aucune conclusion métrique de performance/uptime ne peut être émise.
- Points de traçabilité à revoir, sans patch : locations.ts du candidat lit adresse/téléphone/heures Google NDG depuis pppBusiness; le candidat garde des identifiants de build/config et noms PPP hérités dans certains fichiers, dont __PPP_BUILD_COMMIT__ et variables PPP_* dans .env.example. Seuls des noms de variables d'exemple ont été lus, jamais de valeurs secrètes.

### Cycle 11 — réconciliation documentaire et portée métier
- Catalogue main data/catalogue.json SHA 6c64e287182c6b388d5706122dd497c52cac2b9b : 198 items / 19 catégories. Candidat PR : 10 IDs Clover de marque dans src/config/brands.ts. Public : 193 / 17. Ces trois ensembles restent non alignés et doivent être arbitrés par Matt et vérifiés ensuite dans Clover.
- Lieux : README et data/company.json de main listent NDG, Saint-Léonard et Hochelaga; le public observé liste NDG et Saint-Léonard; le candidat PR configure deux cuisines; issue #1 mentionne pour Hochelaga le code postal H1W 3E4 alors que les sources main README/data/company indiquent H1W 2E6. Décision d'inclusion et adresse exacte de Hochelaga non présumées.
- Documentation technique : README décrit le site statique comme « aucune dépendance », tandis que package.json main déclare pg et nodemailer. Corriger la documentation après vérification du rôle réel de ces dépendances.
- Scope clarification : projet documenté comme restaurant/menu; aucune étiquette nutritionnelle de produit retail, formule fabricant, portion, ingrédients complets ou allergènes certifiés n'est fournie. Ne pas créer de fiche nutritionnelle retail à partir du nom.
- Connecteur Drive re-vérifié par Plugin Management : plugin Google Drive = status=DISABLED_BY_ADMIN, installation_policy=NOT_AVAILABLE, installed=false. Aucun outil Drive utilisable n'est exposé. Recherche Library « Nutrition Shake » et recherche projet détaillée : zéro résultat. Aucune lecture, écriture, signature ou synchronisation Google Drive.
- Autorité/prochaines actions : Matt décide catalogue/SKU/catégories/prix/options, plats hors marque, nombre/adresses/heures des cuisines, allégations/recettes/portions/ingrédients/allergènes/photos/texte juridique. Administrateur organisation doit rendre Drive disponible; propriétaire doit autoriser le dossier. Opérateur Coolify doit fournir preuve strictement lecture seule et expurgée (ressource, service, branche, SHA servi, état/horodatage, logs, TLS/DNS, réponses HTTP des deux routes). Opérateur marchand autorisé vérifie Clover NDG et destinations marchandes après décision. Relecteur Git doit parcourir la totalité des 766 fichiers et donner une review formelle; garder PR #3 brouillon/non fusionnée jusque-là.
- Non-actions de cette reprise : aucun email ou brouillon; aucun achat, abonnement, panier, checkout, commande ou paiement; aucun secret lu; aucune action Coolify, DB LIVE, DNS, marketplace, deploy, restart, suppression, merge, rebase ou force-push. Aucun test de production.

### Continuité des cycles et statut
- Le handoff précédent contient explicitement des entrées nommées Cycles 1, 3, 4, 5 et 6; aucun titre distinct « Cycle 2 » n'a été retrouvé et aucun cycle manquant n'est inventé. Les cinq contrôles nouveaux 7 à 11 s'ajoutent à ces cinq cycles documentés : au moins dix cycles indépendants sont donc explicitement traçables (1 et 3–11).
- Statut : EN COURS — NON FINALISÉ — PAS DE CERTIFICATION 100 % LIVE. Ces observations ne prennent pas la place de Matt, de l'administrateur Drive, de l'opérateur Coolify, du marchand ou du relecteur Git.
- Attestation textuelle : Taktak, opérateur de reprise sous l'autorité permanente de Matt. La signature n'est pas cryptographique; les commits de notes ne sont pas présentés comme GitHub Verified.


## Addendum de continuité — reprise Nutrition Shake, seconde passe — 14 décembre 2026

Le claim existant « successeur — slot 15/15 » est prolongé sans création d'un claim parallèle. Les quinze contrôles complémentaires sont détaillés dans docs/REPRISE-2026-12-14.md (cycles 12–26), suivis du blocage Drive et de la seconde vérification.

### Faits revalidés
- Refs GitHub : main 0bede7daed33a17e881383e26c879c874886dcc5; feat/clone-pppmtl ede3b12636214cf2392de6add311e10bc13321aa.
- PR #3 : open/draft/not merged/mergeable=false; 766 fichiers; compare diverged, 98 ahead / 30 behind, merge-base 663624a702378cabce588712f187544ee8a40141; 0 reviews formelles et 0 commentaires inline de revue.
- CI exacte : main run #89 / 49301761803 success; PR-head push run #152 / 49231810277 success; aucun run pull_request séparé retourné pour le SHA PR; ces jobs sont isolés, pas LIVE.
- Public aujourd'hui : nutrishake.ca et /order présentent 193 / 17; la page affiche poulet frit, pizza, sous-marins, poutines, shawarma/taouk, quesadillas et « Appeler BMBD », alors que le descriptif de marque parle de salades protéinées, végétarien et breuvages. Panier 0 / 0,00 $; aucune commande.
- Référentiels concurrents : main catalogue 198 / 19; PR dix IDs Clover; main trois emplacements vs deux présentés/configurés sur le site/PR. Adresse Hochelaga H1W 3E4 dans issue #1 vs H1W 2E6 dans README/data main.
- Canaux publics NDG : Uber Eats publie H4B 2V5 et 16 h 30–03 h 15; la page DoorDash 27510307 affiche 2,9/5 (10+), « Marque virtuelle » et 00 h 00–02 h 35 / 11 h 00–23 h 05. Pages côté client seulement; aucun contrôle marchand.
- README dit « aucune dépendance » alors que package.json déclare pg et nodemailer. Le builder contient canonical/meta/robots/OpenGraph/JSON-LD et sitemap/robots; pas d'og:image observé. Le serveur statique ajoute nosniff/no-referrer/X-Frame-Options, GET/HEAD, garde path-traversal et timeout 15s; CSP/HSTS non observés dans ce fichier.
- /healthz, /api/public/clover-menu, /robots.txt, /sitemap.xml n'ont pas donné de réponse exploitable au lecteur web. Aucun HTTP 404 ou 503 n'est inféré. La chaîne de code « Live Clover menu unavailable » n'est qu'un corps de réponse 503 conditionnel, non reçu en LIVE.
- Google Drive reste exactement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; recherches Library zéro résultat; aucune lecture, écriture, relecture ou synchronisation Drive.
- Coolify : aucun accès, SHA servi, log runtime, DB LIVE, backup/restore ou rollback obtenu; aucun connecteur Coolify dédié disponible dans la recherche effectuée. Aucun 503 Coolify/limite temporaire rencontré à citer.
- Aucun mail/draft, achat, commande/paiement, secret, changement Coolify/DB/DNS/marketplace, merge ou déploiement.

### Décisions / actions bloquantes
1. Matt approuve le menu/SKU/prix/options, les cuisines, adresses/heures, produits/allergènes/recettes/photos/légal.
2. Admin rend Drive disponible; propriétaire autorise le dossier; ensuite seulement lecture/sync/contrôle de retour.
3. Opérateur Coolify fournit un export strictement lecture seule, expurgé, avec SHA réellement servi et réponses HTTP runtime.
4. Opérateur DB vérifie rôle/migrations/backup/rollback sans changer la production.
5. Opérateur marchand vérifie Clover et les canaux après décision Matt.
6. Relecteur Git examine 766 fichiers et réconcilie 98/30; PR reste draft/open.
7. Aucune publication avant revalidation et autorisation explicite.

**EN COURS — NON FINALISÉ — aucune preuve 100 % LIVE.**
