# Nutrition Shake — note de clarification du périmètre et preuves disponibles
Date : 2026-12-10 (HNE)
Dépôt : https://github.com/takatakca/NUTRISHAKE.CA

## Conclusion provisoire
Les sources officielles actuellement lues identifient **Nutrition Shake comme une franchise de restaurant** du Groupe TAKATAK. Elles ne démontrent pas l'existence d'une boisson Nutrition Shake emballée vendue comme produit de détail. Le mandat de publication qui est étayé par les documents est donc, à ce stade, le site du restaurant et son menu. Cette conclusion de cadrage ne remplace pas la confirmation finale de Matt si l'intention du projet a changé.

Ne pas remplir la fiche de « shake emballé » ni un tableau comparatif de boissons de détail à partir des concurrents. Le benchmark Kate Farms / Ensure / BOOST / Equate reste une recherche comparative externe, pas une preuve sur les produits Nutrition Shake.

## Sources et éléments probants
1. `README.md` et `COMPANY-INFORMATION.md` v3 (fichier maître du 2026-10-31) classent Nutrition Shake parmi les 18 franchises de restaurants du Groupe TAKATAK. La marque y est associée au domaine nutrishake.ca, à un téléphone de restaurant, à des adresses de cuisine et à des heures d'ouverture.
2. La configuration de la PR #3 (`src/config/brands.ts`, `src/config/business.ts`, `src/config/locations.ts`, `src/data/menu.ts`) décrit une marque de restaurant, avec cuisines NDG et Saint-Léonard, menus de salades protéinées, options végétariennes, boissons de service et commandes par Clover / plateformes. Elle ne décrit pas une référence SKU de boisson emballée.
3. La page publique de marque https://www.pppmtl.com/marques/nutrishake se présente explicitement comme un restaurant fast-food. Son instantané énumère 6 salades protéinées, 4 articles végétariens/boissons et 6 frappés/rafraîchissements (16 entrées au total). Les 6 frappés/rafraîchissements sont indiqués « pas encore en commande en ligne — appeler ». Cette page affiche aussi trois emplacements, dont Hochelaga, et des heures différentes du fichier maître.
4. La fiche ON2GO https://on2go.ca/en/restaurants/nutrition-shake/ se présente également comme une fiche de restaurant. Son instantané énumère 10 entrées de menu et deux cuisines (NDG et Saint-Léonard), avec un avertissement : prix et horaires sont des instantanés publiés et doivent être confirmés auprès du restaurant.
5. L'accueil public https://nutrishake.ca/ consulté le 2026-12-10 affiche « Salades protéinées et options santé — Montréal », « Notre nouveau site arrive bientôt » et un lien de menu/commande vers ON2GO. Il ne présente pas d'emballage, de fabricant de boisson, de format retail ou de tableau nutritionnel.

Aucune de ces pages ne fournit une étiquette de boisson emballée, un fabricant légal de ce produit, un code SKU/GTIN, une portion d'étiquette, un tableau de valeur nutritive, la liste complète des ingrédients ou une déclaration d'allergènes.

## Divergences de périmètre à conserver ouvertes
| Sujet | Source A | Source B | État |
|---|---|---|---|
| Type de projet | Fichier maître et README : franchise de restaurant | Nom « Nutrition Shake » pourrait être interprété comme boisson emballée | Les preuves disponibles favorisent le restaurant; aucune preuve de produit emballé |
| Menu | Catalogue statique `main` : 198 fiches génériques | PR #3 : sous-ensemble de marque de 10 articles; pppmtl.com : 16 entrées incluant frappés | Décision sur le menu public et son périmètre à obtenir |
| Emplacements | PR #3 et ON2GO : NDG + Saint-Léonard | Fichier maître/README et page pppmtl.com : Hochelaga est également listé | Confirmer si Hochelaga est actif pour la marque ou conservé à titre historique/annuaire |
| Heures NDG | `COMPANY-INFORMATION.md` v3 : 11:00–23:00 pour Nutrition Shake | Page de marque pppmtl.com et ON2GO : horaires tardifs affichés (snapshot) | Le fichier maître est la source d'entreprise canonique; les fiches publiques contradictoires doivent être réconciliées, ne pas inventer |
| Heures Saint-Léonard | Master/PR : 11:00–23:00 | ON2GO snapshot : 09:00–23:00; page de marque : 11:00–23:00 | Maintenir la valeur approuvée du master jusqu'à correction confirmée |
| Prix de cueillette | Règle groupe dans le master : prix affiché en succursale, livraison ×1,20, DoorDash ramassage ×1,15 | Certaines notes historiques du projet évoquent un traitement différent du ramassage direct | Appliquer la règle maître uniquement après vérification de son implémentation pour chaque canal |
| Frappés / rafraîchissements | Page de marque : 6 boissons avec prix indicatifs, non disponibles en commande en ligne (appel) | NS-05 : prix/imports historiques à reconfirmer | Ne pas ajouter au panier ni au menu commandable sans confirmation du prix et de la disponibilité actuels |

## Conséquence pour la fiche nutritionnelle
- Pour les plats servis par le restaurant : seules les recettes et portions approuvées par la cuisine peuvent soutenir les calories, protéines, ingrédients et allergènes. Demander une fiche par plat et par portion.
- Pour les frappés/rafraîchissements : il faut une recette exacte par format (petit/grand), ingrédients, marques/fournisseurs utilisés, portions et allergènes. Les prix visibles sur une page marketing ne sont pas une preuve de composition.
- Pour une boisson emballée : obtenir l'emballage complet et la documentation du fabricant (SKU/GTIN, format, portion, NFP canadien, ingrédients, allergènes, allégations et nom légal du fabricant). Aucun de ces éléments n'a été trouvé dans les fichiers ou pages contrôlés.
- Ne pas transposer calories, protéines, ingrédients, allergènes ou allégations provenant de Kate Farms, Equate, Ensure ou BOOST vers Nutrition Shake.

## Suivi technique et production (état au 2026-12-10, 18:45 HNE)
- PR #3 : https://github.com/takatakca/NUTRISHAKE.CA/pull/3 — ouverte, en brouillon, non fusionnée. Head `826a99793fbfd55a0ca06b5f146cf9756e7e6d53`; base `be5f84b3e20e1baa56550b508a5649442ff9656f`; 760 fichiers modifiés dans la comparaison, la refonte est de grande ampleur.
- Run PR `48675643786` : deux jobs terminés avec succès (build, typecheck, lint, tests, contrôle contact desktop/mobile; PostgreSQL schema / tenant isolation).
- Run de finalisation PR `48675636766` : PostgreSQL réussi; job qualité/build terminé jusqu'aux tests de formulaire en navigateur, encore en cours au dernier contrôle.
- `main` reste la vitrine statique v3, avec le catalogue générique de 198 fiches. PR #3 contient l'application refondue; aucune fusion n'est faite.
- `nutrishake.ca` : le contrôle web courant lit toujours la page d'attente et son lien ON2GO. Aucune preuve d'un SHA de la PR servi par le domaine ni d'un health endpoint lié au service.
- Le contrôle web actuel n'a pas pu charger `/menu/`, `/healthz`, `/robots.txt` ou `/sitemap.xml`; un commentaire GitHub du 2026-12-10 17:16 HNE rapporte des HTTP 404 pour ces routes et pour `/order`, `/contact`, `/locations/ndg` et `/locations/saint-leonard`. Ne pas présenter cette ancienne vérification comme un nouveau test HTTP de ce présent tour.
- Le navigateur connecté n'expose aucune session Coolify; aucun outil Coolify spécifique n'est connecté. Le compte/plugin search n'a pas révélé de connecteur Coolify utilisable. Aucun service d'hébergement alternatif n'est substitué.
- Notes main plus récentes : Contabo a confirmé le réseau de la machine le 2026-11-03 et le ticket `16240531435` a été fermé le 2026-11-06 faute de réponse. Cela ne démontre pas le rattachement de `nutrishake.ca` à l'application Coolify, la branche/SHA déployée, ni la restauration/rollback.
- Paiements Clover : le code `src/lib/integration/providers/clover/webhook.ts` a un chemin durable qui exige `DATABASE_URL` en production, enregistre le reçu/paiement et le travail de cuisine dans PostgreSQL; sans stockage durable en production le handler renvoie HTTP 503. La mémoire de processus est le repli sandbox. **Le code prévu ne prouve pas que PostgreSQL ni les secrets Clover de production soient configurés ou testés.**
- Aucun achat, paiement, commande de test, fusion ou déploiement n'a été effectué. Aucun SHA LIVE confirmé.
- Google Drive est indisponible sur ce compte Free : note GitHub mise à jour; aucune prétendue synchronisation Drive.

## Décisions / pièces qui restent nécessaires
1. Confirmation finale du périmètre : site restaurant/menu, ou produit emballé distinct.
2. Confirmation du menu public (10 PR / 16 page de marque / 198 catalogue v3) et du statut de Hochelaga.
3. Confirmation/correction des horaires et prix divergents dans les répertoires publics, selon le master.
4. Fiches cuisine par portion, recettes, ingrédients et allergènes; étiquettes fabricant si un SKU emballé existe.
5. Accès autorisé à l'application Coolify associée à nutrishake.ca, puis identification du projet, du dépôt, de la branche, du SHA et des services.
6. Configuration et vérification des variables LIVE via le coffre de production, sans mettre de secrets dans GitHub ou le chat.
7. Revue juridique des politiques, photos réelles et package Android/empreintes validés.
8. Preuve du domaine après déploiement : page, routes, /healthz avec SHA attendu, intégrations, accessibilité, performance, backup/restore et rollback.

**État : EN COURS — NON FINALISÉ. Le courriel « TERMINÉ — Nutrition Shake » n'est pas autorisé tant que tous les contrôles LIVE ne sont pas passés.**
