# Portfolio Léo Torres

## Déploiement Vercel

Utilise le preset **Vite**, `pnpm run build` comme commande de build, `dist` comme
répertoire de sortie et `pnpm install --frozen-lockfile` pour l’installation.

Portfolio React/Vite de Léo Torres, avec des routes publiques localisées :

- Français : `/fr-fr/profil`, `/fr-fr/competences`, `/fr-fr/projets`, `/fr-fr/projets/:slug`, `/fr-fr/contact`, `/fr-fr/confidentialite`
- English: `/en-us/profile`, `/en-us/skills`, `/en-us/projects`, `/en-us/projects/:slug`, `/en-us/contact`, `/en-us/privacy`

## Développement

Le projet utilise la version de pnpm indiquée dans `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Vérifications

```bash
pnpm format:check
pnpm lint
pnpm build
```

Le lint repose sur Oxlint et le formatage sur Oxfmt. Aucun hook pre-commit n’est configuré.
