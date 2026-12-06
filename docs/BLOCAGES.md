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
