# Ligue Togolaise Contre le Cancer (LTCC)

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Déployé sur Vercel](https://img.shields.io/badge/d%C3%A9ploy%C3%A9%20sur-Vercel-000000?logo=vercel&logoColor=white)](https://ltcc-us.vercel.app)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-43853D?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Voir le site](https://img.shields.io/badge/site-ltcc--us.vercel.app-1F3A5F)](https://ltcc-us.vercel.app)

## Présentation

Site vitrine de la Ligue Togolaise Contre le Cancer, conçu pour un usage rassurant après un diagnostic. Contenus en français.

C’est un site statique, pensé d’abord pour le mobile, qui rassemble des informations, des articles et des ressources sur le cancer.

URL de production : https://ltcc-us.vercel.app

- Les formulaires sont des interfaces uniquement : aucun paiement ni envoi réel n’est effectué.
- Les photographies sont des images libres (Unsplash, Pexels) et ne représentent pas des patients de la LTCC. Voir [\`/credits\`](https://ltcc-us.vercel.app/credits/).
- Plusieurs coordonnées et listes de centres sont marquées « À confirmer par la LTCC ».

## Stack

- [Astro](https://astro.build) 7 pour la génération du site statique
- CSS et JavaScript pour les styles et les interactions
- TypeScript pour les données et les contenus
- Polices Fraunces et Source Sans 3 hébergées localement
- [@astrojs/sitemap](https://docs.astro.build/fr/guides/integrations-guide/sitemap/) pour le plan du site
- Node.js 22 ou version ultérieure et npm
- [Vercel](https://vercel.com) pour l’hébergement

## Démarrage

Prérequis : Node.js 22 (version 22.23.4 ou ultérieure, voir \`package.json\` et \`.nvmrc\`).

\`\`\`bash
git clone https://github.com/chals-stack/ltcc-site.git
cd ltcc-site
npm install
npm run dev
\`\`\`

| Commande | Description |
| --- | --- |
| \`npm install\` | Installe les dépendances du projet. |
| \`npm run dev\` | Lance le serveur de développement local. |
| \`npm run build\` | Génère le site statique dans le dossier \`dist/\`. |
| \`npm run preview\` | Affiche localement le site généré dans \`dist/\`. |

Le déploiement sur Vercel utilise la commande \`npm run build\` et le dossier de sortie \`dist/\`, tels que définis dans \`vercel.json\`.

## Structure

\`\`\`text
ltcc-site/
├── public/              # Fichiers statiques : logo, icônes, images, polices, manifeste
├── scripts/             # Script de génération des ressources graphiques
├── src/
│   ├── components/      # Composants réutilisables
│   ├── data/            # Articles, ressources et autres données
│   ├── layouts/         # Mises en page communes
│   ├── pages/           # Pages du site
│   └── styles/          # Feuilles de style
├── astro.config.mjs     # Configuration d’Astro, plan du site et externalisation
├── vercel.json          # Configuration du déploiement et en-têtes de sécurité
├── package.json         # Dépendances et commandes
├── tsconfig.json        # Configuration TypeScript
└── AMELIORATIONS.md     # Journal des améliorations
\`\`\`

## Sécurité

Le site en production applique une Content Security Policy (CSP) stricte, définie dans \`vercel.json\`.

- Les scripts exécutables ne peuvent être chargés que depuis le site lui-même ; les scripts intégrés aux pages et les attributs d’événements intégrés sont interdits.
- Lors de la génération, \`astro.config.mjs\` extrait les scripts et les feuilles de style intégrés aux pages vers des fichiers distincts dans \`/_astro/\`.
- Le site interdit l’intégration de ses pages dans un cadre (\`frame-ancestors 'none'\`), les objets intégrés et l’envoi de formulaires vers d’autres domaines.
- \`vercel.json\` ajoute également les en-têtes HSTS, \`X-Content-Type-Options\`, \`Referrer-Policy\`, \`Permissions-Policy\` et \`X-Frame-Options\`.

Lors d’une modification, privilégiez les feuilles de style et les scripts externes. Ne versionnez jamais les fichiers \`.env\` ni aucun secret.
