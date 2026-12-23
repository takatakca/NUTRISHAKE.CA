# Nutrition Shake

**Nutrition Shake** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément | Information |
|---|---|
| Marque | Nutrition Shake |
| Domaine | nutrishake.ca |
| Courriel de marque | nutrishake.ca@gmail.com |
| Téléphone | +1 450-999-4999 |
| Heures | 11:00 – 23:00, tous les jours |
| NDG | 6280 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Hochelaga | 3583 rue Sainte-Catherine E, Montréal QC H1W 2E6 |
| Nom public | Groupe TAKATAK |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Développement

Site statique (Node ≥ 20, aucune dépendance). PostgreSQL sur Coolify seulement pour la commande future (`db/schema.sql`).

```
node scripts/build-catalogue.mjs "<Catalogue produits maître v3.md>"   # regénère data/catalogue.json
npm run build   # → dist/
npm test
```

État, blocages et questions : [docs/BLOCAGES.md](docs/BLOCAGES.md) · [docs/NOTES-2026-12-05.md](docs/NOTES-2026-12-05.md).
