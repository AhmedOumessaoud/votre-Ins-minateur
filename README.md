# Votre Inséminateur — الملقح ديالك

Landing page React + Vite + TypeScript, Tailwind CSS et icônes Lucide. Langue arabe par défaut, français complet, préférence locale, RTL/LTR, catalogue de neuf races, annuaire filtrable, fenêtres accessibles et formulaires WhatsApp.

## Démarrage

```sh
npm install
npm run dev
npm run build
```

Vercel : commande `npm run build`, sortie `dist`. Aucun serveur ni clé API nécessaire.

## Configuration avant lancement commercial

Modifier `src/data.ts` : numéro WhatsApp officiel au format international, téléphone, adresse, email, données validées des membres, disponibilité des races, informations du livre. Les liens WhatsApp restent bloqués tant que le numéro officiel est vide ; aucun faux numéro n’est utilisé. Les demandes sont préparées côté navigateur, sans base de données.

Les profils sont explicitement fictifs. Aucun appel individuel n’est proposé pour ces profils sans numéro réel. Les dossiers éditoriaux attendent validation technique. Le monogramme CIA est provisoire : fournir le logo original, l’afficher dans le composant de marque et remplacer le favicon. La couverture HTML du livre est une maquette provisoire signalée ; `config.bookCover` accepte le chemin du vrai visuel.

Les références fournies inspirent une seule page reconstruite en HTML/CSS. Les captures ne servent jamais d’arrière-plan. Quatorze photographies illustratives ont été générées avec l’outil Imagegen intégré, puis converties en WebP dans `public/assets/`. Leurs prompts sont documentés dans `ASSET-PROMPTS.md`.

Géographie : 12 régions / 75 provinces et préfectures. Source de contrôle : [HCP, RGPH 2024](https://www.hcp.ma/downloads/RGPH-2024_t22752.html). Les noms de provinces sont des noms propres en français dans les deux langues.

Vérifications : compilation TypeScript et production Vite réussies, réponse HTTP locale 200, inspection des quatorze images. La vérification interactive et les captures aux six largeurs demandées n’ont pas pu être effectuées, car l’hôte navigateur de la session est indisponible. Les styles couvrent 320 à 1440 px ; cette couverture n’équivaut pas à une validation visuelle.

Ajouter le domaine officiel et les URL absolues des métadonnées Open Graph, puis le sitemap et robots.txt lors du lancement public. La version Sites est privée par défaut.
