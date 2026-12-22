# Portfolio Léo Torres

- Application React, TypeScript, Vite et Tailwind CSS. Utiliser pnpm.
- Pages publiques en français (`fr-fr`) et en anglais (`en-us`) : garder leurs textes et métadonnées cohérents.
- Suivre la direction de `DESIGN.md` et réutiliser les composants et tokens déjà présents.
- Préserver les parcours existants, les thèmes clair/sombre, le responsive, l’accessibilité clavier et `prefers-reduced-motion`.
- Écrire simplement. Ne pas inventer d’expérience, de compétence ou d’information légale.
- Maintenir routes, canonical, hreflang, sitemap, `robots.txt` et `llms.txt` ensemble lors d’un changement de page publique.
- Éviter les dépendances, abstractions et fichiers sans usage démontré.
- Valider avec `pnpm lint`, `pnpm format:check` et `pnpm build` selon les fichiers modifiés. Le build inclut TypeScript.
- Ne pas publier ni déployer sans demande. Commit et push seulement si l’utilisateur le demande.
