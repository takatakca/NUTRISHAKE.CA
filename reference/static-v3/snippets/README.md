# Alerte fraude « appel en cours »

Déposer ici `appel-en-cours.html` : le snippet officiel par marque (paquet 18/18 détenu par Taktak).
Le build l'injecte automatiquement sur les pages sensibles listées dans `SENSITIVE_PAGES`
(`scripts/build-site.mjs`) : connexion, paiement, confirmation de commande.

Le texte du snippet n'est PAS réécrit ici : on utilise la version officielle, telle quelle.
Tant que le fichier est absent, le build l'indique en avertissement et `docs/BLOCAGES.md` garde le blocage ouvert.
