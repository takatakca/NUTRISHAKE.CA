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
| Nom public | Groupe TAKATAK |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Développement

Copie conforme du code de pppmtl.com (TanStack Start + Nitro, Bun, Clover, PostgreSQL), avec les données de Nutrition Shake.

```
bun install --frozen-lockfile
bun run dev
bun run typecheck && bun run lint && bun run test
NITRO_PRESET=node-server bun run build
npm start    # node .output/server/index.mjs
```

Variables d'environnement : `.env.example` (noms seulement). Base PostgreSQL sur Coolify seulement.

État, blocages et questions : [docs/BLOCAGES.md](docs/BLOCAGES.md) · [docs/NOTES-2026-12-06.md](docs/NOTES-2026-12-06.md).

## Deux versions, deux suites de tests

La racine contient l’application Nitro de la PR nº 3. Le serveur doit indiquer `service=nutrishake` et le SHA de 40 caractères dans `/healthz`. En l’absence de Git au moment du build, fournir `SOURCE_COMMIT` à la construction. Une réponse de santé ne valide pas la configuration des services marchands.

La [référence statique v3](reference/static-v3/) reprend les sources, les 198 fiches, le serveur et les tests de [main à be5f84b3](https://github.com/takatakca/NUTRISHAKE.CA/tree/be5f84b3e20e1baa56550b508a5649442ff9656f). Depuis ce sous-dossier, exécuter `npm install`, `npm run build` puis `npm test`. Un workflow séparé vérifie aussi le parcours Chromium et la base jetable. Les tests de la marque comparent les liens actifs par cuisine avec ce registre.

Cette référence conserve le travail antérieur pour comparaison. Son serveur de comptes, son schéma SQL et son dossier dist ne font pas partie du déploiement Nitro. Les 198 fiches ne donnent aucune autorisation de vente. Ne pas appliquer les deux schémas à une même base.

## Image dédiée pour Coolify

Sur une ressource Nutrition Shake distincte, choisir `Dockerfile.coolify` à la racine et transmettre le SHA Git complet dans l’argument de construction `SOURCE_COMMIT`. Le serveur Node écoute sur le port 3000. La construction exige le SHA et utilise le fichier de verrouillage Bun. Le contrôle embarqué compare `/healthz` au service `nutrishake` et à la révision inscrite dans l’image.

La CI démarre cette image en local sur le runner et vérifie ses pages publiques sans identifiants marchands. Avant toute bascule, vérifier séparément la ressource, les liaisons de domaines et les prérequis du [dossier de déploiement](docs/P0-ACCESS-AND-DEPLOYMENT-2026-12-11.md). Une réponse de `bmbd` sur le domaine public indique une autre application.
