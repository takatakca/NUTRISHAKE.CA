# Blocages et décisions en attente — Nutrition Shake (nutrishake.ca)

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