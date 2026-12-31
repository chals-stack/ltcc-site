# 100 améliorations du site LTCC

Journal des améliorations livrées sur cette version. L’URL de production reste `https://ltcc-us.vercel.app`.

## Identité et icônes

1. `favicon.ico` multi-tailles 16, 32 et 48 px, tiré de l’emblème ruban-cœur.
2. Favicon SVG vectoriel de l’emblème, avec fond clair.
3. Icônes PNG 16, 32 et 48 px pour les navigateurs qui n’utilisent pas l’ICO.
4. `apple-touch-icon` 180 × 180 px pour l’écran d’accueil iOS.
5. Icône Android 192 × 192 px déclarée dans le manifeste.
6. Icône Android 512 × 512 px pour l’installation et les fiches d’application.
7. Icône maskable 512 × 512 px, avec marge de sécurité autour de l’emblème.
8. `site.webmanifest` en français, avec `theme_color` `#0E4C86` et `background_color` `#F4F8FD`.
9. Icône Safari pinned tab en SVG monochrome, couleur `#0E4C86`.
10. Balise `theme-color` alignée sur le bleu de la Ligue.

## Fichiers techniques et navigation d’erreur

11. `robots.txt` autorise tout le site et pointe vers le sitemap de production.
12. `sitemap.xml` liste les 26 pages publiques, chacune avec une date `lastmod`.
13. Les `lastmod` des articles reprennent leur date de publication.
14. `humans.txt` présente l’organisation, la langue, la conception et les limites de la maquette.
15. `security.txt` est publié sous `/.well-known/`, avec contact, expiration et politique de confidentialité.
16. Page 404 dessinée dans le style du site, avec photo, actions utiles et numéro d’écoute.
17. La page 404 est en `noindex, follow` et possède son propre visuel Open Graph.
18. `vercel.json` active `trailingSlash` pour rediriger les URL sans barre finale.
19. Les liens internes du site utilisent désormais la barre finale canonique.
20. Le pied de page expose `humans.txt`, le téléphone et l’e-mail de contact.

## Aperçus de liens

21. Visuel Open Graph 1200 × 630 de la page d’accueil, avec emblème, titre et photo.
22. Visuel Open Graph dédié à la page Activités.
23. Visuel Open Graph dédié au blog.
24. Visuel Open Graph généré pour chacun des 14 articles, avec titre, photo et emblème.
25. Visuel Open Graph dédié à la page Ressources.
26. Visuel Open Graph dédié à la page Agir.
27. Visuel Open Graph commun aux pages légales, décliné aussi pour contact, don et 404.
28. Chaque page déclare `og:title`, `og:description`, `og:url`, `og:type`, `og:locale` `fr_FR` et `og:site_name`.
29. Chaque image de partage déclare `og:image:alt`, `og:image:width` 1200 et `og:image:height` 630.
30. Carte Twitter `summary_large_image`, avec titre, description, image et texte alternatif.
31. URL canonique absolue sur chaque page, basée sur `https://ltcc-us.vercel.app`.
32. Les articles déclarent `article:published_time` et `article:modified_time`.

## Sources cliquables

33. Composant de lien externe : nouvel onglet, `rel="noopener noreferrer"`, icône et libellé accessible.
34. Chaque source des articles du blog est un lien cliquable.
35. Liste numérotée des références en fin d’article.
36. Appels de citation dans le texte, reliés à la référence correspondante.
37. Lien « Retour au texte » depuis chaque référence vers l’appel de citation.
38. Les sources de la page Activités sont des liens externes accessibles.
39. Les sources de la page Ressources sont des liens externes accessibles.
40. Les sources de l’accueil et de la page Contact sont des liens externes accessibles.
41. L’article Lancet pointe vers le DOI `https://doi.org/10.1016/S1470-2045(21)00720-8`, qui répond HTTP 200.
42. Novembre Bleu cite l’article GMAT du 4 novembre 2025, et non plus l’archive générique.
43. La collecte de sang d’octobre 2026 cite la page de l’Aéroport de Lomé, vérifiée en HTTP 200.
44. Les 29 URL de sources citées ont été contrôlées : chacune renvoie HTTP 200.

## Images, textes alternatifs et descriptions

45. Texte alternatif descriptif en français sur chaque image informative.
46. Images décoratives en `alt=""` et `aria-hidden="true"`.
47. Photos d’article en `figure` avec légende de crédit et lien vers la page Crédits.
48. Les légendes rappellent qu’il s’agit de photographies d’illustration, pas de patients de la LTCC.
49. Meta description unique par page, longueur contrôlée entre 150 et 160 caractères.
50. Texte alternatif unique pour chaque image Open Graph.

## Données structurées et SEO

51. JSON-LD `NGO` avec nom, logo, e-mail, téléphone et adresse encore à confirmer.
52. JSON-LD `WebSite` avec `SearchAction` vers la recherche du blog.
53. JSON-LD `BreadcrumbList` sur toutes les pages intérieures.
54. JSON-LD `BlogPosting` avec auteur, dates, image et citations.
55. JSON-LD `FAQPage` sur la page Ressources, aligné sur les questions du guide.
56. `hreflang="fr"` et `hreflang="x-default"` sur chaque page.
57. Attribut `lang="fr"` sur le document.
58. Hiérarchie de titres contrôlée : un seul `h1` par page, sans saut de niveau.
59. La recherche du blog lit le paramètre `?q=` prévu par `SearchAction`.
60. Fil d’Ariane visible, avec `aria-current="page"` sur l’élément courant.

## Performance

61. Dérivés AVIF générés pour les photographies du site.
62. Dérivés WebP 800 px déjà utilisés comme base responsive.
63. Balises `picture` avec `srcset` AVIF et WebP sur les photos de contenu.
64. `srcset` responsive également sur les héros de page.
65. Chargement différé des images hors premier écran.
66. `fetchpriority="high"` sur l’image principale d’accueil et des héros.
67. `decoding="async"` sur les images.
68. Polices locales latin en `woff2`, sous-ensemble déjà limité au latin.
69. Préchargement des deux fichiers de police critiques.
70. `font-display: swap` pour éviter le texte invisible pendant le chargement.
71. HTML compressé à la construction.
72. En-têtes de cache longs pour `/_astro/`, les polices, les images, les visuels OG et les icônes.

## Accessibilité

73. Lien d’évitement « Aller au contenu ».
74. Repère `main#contenu`, focusable après le lien d’évitement.
75. Navigation principale nommée, pied de page et titres de sections.
76. `aria-current="page"` limité à la page réellement ouverte.
77. Styles `:focus-visible` contrastés.
78. Respect de `prefers-reduced-motion` pour le défilement, les révélations et le carrousel.
79. Contraste des textes et des boutons conservé dans la palette bleu, blanc et rose.
80. Menu mobile : focus placé à l’ouverture, boucle Tab, fermeture par Échap.
81. Bandeau cookies non modal : il ne vole plus le focus et ne piège plus le clavier.
82. Échap enregistre le choix « sans mesure » et rend le focus au contenu.
83. Libellés de formulaires associés, y compris les cases à cocher désormais identifiées.

## Expérience de lecture et d’usage

84. Fil d’Ariane sur les pages intérieures.
85. Bouton « Retour en haut », visible après défilement.
86. Barre de progression de lecture sur les articles.
87. Boutons de partage WhatsApp, Facebook, LinkedIn, X et Telegram.
88. Bouton « Copier le lien », avec message de confirmation.
89. Articles liés en bas de chaque article.
90. Sommaire d’article, avec ancres vers chaque paragraphe et vers les références.
91. Feuille de style d’impression pour le guide, les articles et les pages légales.
92. Encart d’écoute sur l’accueil, les ressources, le contact et la page 404.
93. Page 404 qui renvoie vers l’accueil, le guide et le blog.
94. Validation de formulaire en français, focus sur le premier champ invalide, message relié par `aria-describedby`.
95. Recherche et filtres du blog, avec état vide annoncé.
96. Lien depuis l’article « Après l’annonce » vers la liste de questions du guide.

## Sécurité, cache et confidentialité

97. Content-Security-Policy, avec `frame-ancestors 'none'`.
98. HSTS `max-age=63072000; includeSubDomains; preload`.
99. `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` et `Permissions-Policy` restrictive.
100. Aucun outil de mesure d’audience : le choix cookies reste local, et la politique le dit explicitement.
