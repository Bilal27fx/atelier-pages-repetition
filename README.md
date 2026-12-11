# Répétition GitHub Pages

Ce fork sert à répéter le parcours GitHub et Orca avant un atelier. La démo utilise uniquement des données fictives.

Avec Node.js 24 et npm, lancez `npm ci` puis `npm run dev`. Testez avec `npm test` et vérifiez le build avec `npm run build`.

Le workflow de vérification s’exécute pour les PR vers `main`. Le workflow de déploiement publie le build statique à chaque mise à jour de `main` et peut aussi se lancer depuis l’onglet Actions.
