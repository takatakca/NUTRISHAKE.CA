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
NITRO_PRESET=node-server bun run build   # → .output/ (node .output/server/index.mjs)
```

Variables d'environnement : `.env.example` (noms seulement). Base PostgreSQL sur Coolify seulement.

État, blocages et questions : [docs/BLOCAGES.md](docs/BLOCAGES.md) · [docs/NOTES-2026-12-06.md](docs/NOTES-2026-12-06.md).
