# Site de Lucas Moreau (React + Vite + Framer Motion)

## Lancer
    npm install
    npm run dev

## Mettre à jour les cours
Le dossier de cours (3em/4em/5em/6em) n'est jamais modifié, seulement lu.

    npm run catalog -- --src "/chemin/vers/cours2026"        # régénère src/data/catalog.json
    npm run catalog:sync -- --src "/chemin/vers/cours2026"   # + copie les fichiers PUBLICS dans public/cours/

- `Archive/` est ignoré. Fichiers **prof** (dossier « Évaluations », corrigés, barèmes, interros) : listés dans l'Espace prof, **jamais copiés** ni publiés.
- `public/cours/` (≈93 Mo, fichiers ≤ 25 Mo) est commité pour que les téléchargements marchent. Les fichiers plus lourds (ex. vidéo 51 Mo) restent « sur demande ». Option : `--max-mb 50`.

## Déployer sur GitHub Pages
1. Pousser le projet sur la branche `main`.
2. Dépôt > Settings > Pages > Source : **GitHub Actions**.
3. Chaque push déploie. Le build utilise `base: './'` et un routage par hash (`#/cours`) : aucun réglage de chemin nécessaire.

## Limite de sécurité
Le code de l'Espace prof (`src/pages/Prof.jsx`, défaut `prof`) n'est qu'un verrou visuel : lisible dans le JS publié. La vraie protection = ne pas publier les fichiers sensibles (c'est le cas ici).

## Mode élève / prof
- Défaut : **mode élève** (cours + activités liées uniquement). Bouton « 🔒 Accès prof » : code dans `src/config.js` (`PROF_CODE`, défaut `prof`, à changer). Verrou côté navigateur, non sécurisé.
- Fiches séquence internes, tableaux de couverture, évaluations, corrigés : marqués `prof` et **jamais copiés** dans `public/cours` (dépôt public).

## Page Test (non publiée)
`src/pages/Test.jsx` + `test.css` : ignorés par git, route `#/test` active uniquement avec `npm run dev`, absente du build de prod.

## Sécurité (audit v4)
CSP + referrer dans index.html, 0 vuln npm (vite 6), aucun secret, fichiers prof absents de public/cours et dist. Code prof = verrou visuel uniquement.
