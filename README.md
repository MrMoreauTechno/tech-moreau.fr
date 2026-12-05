# Site de Lucas Moreau (React + Vite + Framer Motion)

## Lancer
    npm install
    npm run dev

## Mettre à jour les cours
Le dossier de cours (3em/4em/5em/6em) n'est jamais modifié, seulement lu.

    npm run catalog -- --src "/chemin/vers/cours2026"        # régénère src/data/catalog.json
    npm run catalog:sync -- --src "/chemin/vers/cours2026"   # + copie les fichiers PUBLICS dans public/cours/

- `Archive/` est ignoré. Fichiers **prof** (dossier « Évaluations », corrigés, barèmes, interros) : listés dans l'Espace prof, **jamais copiés** ni publiés.
- `public/cours/` est dans `.gitignore` par défaut (≈100 Mo). Pour que les liens fonctionnent en ligne, retire cette ligne de `.gitignore` et commite les fichiers (limite GitHub : 100 Mo/fichier ; les fichiers > 90 Mo sont ignorés).

## Déployer sur GitHub Pages
1. Pousser le projet sur la branche `main`.
2. Dépôt > Settings > Pages > Source : **GitHub Actions**.
3. Chaque push déploie. Le build utilise `base: './'` et un routage par hash (`#/cours`) : aucun réglage de chemin nécessaire.

## Limite de sécurité
Le code de l'Espace prof (`src/pages/Prof.jsx`, défaut `prof`) n'est qu'un verrou visuel : lisible dans le JS publié. La vraie protection = ne pas publier les fichiers sensibles (c'est le cas ici).
