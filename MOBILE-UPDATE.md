# Révision mobile

Sous 700 px, `src/MobileReference.tsx` et `src/mobile-reference.css` affichent la composition mobile inspirée des deux références : bandeau CIA, photographie principale, présentation sur deux colonnes, cinq cartes de services, catalogue sur trois colonnes, annuaire sur trois colonnes, deux demandes côte à côte, livre sur deux colonnes, trois articles et deux bannières avec portraits transparents. Les formulaires et fenêtres sont partagés avec la version bureau. Le catalogue montre six races, puis les neuf via « afficher toutes les races ».

Les 19 visuels générés sont dans `public/assets`. Les profils fictifs sont signalés. Les coordonnées et le logo officiels restent à fournir.

Un double-clic sur `index.html` charge `standalone/app.js` et `standalone/app.css`. `npm run build` régénère cette version ainsi que `dist`. Conserver les dossiers `standalone` et `public` à côté d’`index.html`.

Validation : build TypeScript/Vite et génération de la version directe réussis. Tests DOM réussis pour les fenêtres de demande et de race, les neuf races, les provinces dépendantes, le filtre régional, la traduction française et la préférence enregistrée. Inspection des quatre nouveaux visuels. La validation visuelle aux différentes largeurs reste à effectuer : l’hôte navigateur est indisponible et les fenêtres Chrome natives sont minimisées, sans restauration accessible dans cette session.

## Quatre nouveaux visuels

Mode : outil Imagegen intégré. Destination : `public/assets/`. Les quinze premiers prompts figurent dans `ASSET-PROMPTS.md`.

- `mobile-hero.webp` : Photorealistic agricultural landing page hero photograph portrait 1024x1536. Moroccan green pasture, distant Atlas mountains, modern cattle shed at right middle distance. Three healthy cattle full body grouped across lower half: Holstein black white left, Montbeliarde red white middle, cream Charolais right. Large bright blue sky with soft clouds fills upper 40 percent for HTML text, Moroccan red flag with accurate green pentagram flying at upper right. Vivid greens, daylight, premium realistic farm photography. No words, no logo, no interface.
- `network-cutout.png` : Photorealistic isolated Moroccan agricultural technician seen from behind, waist up, dark forest green polo jacket and green baseball cap, arms relaxed. Subtle unbranded leaf embroidery on back, no lettering. Clean studio cutout with genuinely transparent background, full torso visible no clipping at top or sides. Premium agricultural website membership banner.
- `farmer-cutout.png` : Photorealistic friendly Moroccan livestock farmer with straw hat, denim work shirt, smiling, arms crossed, isolated waist up studio cutout on genuinely transparent background. Full hat and arms visible, no text no logos. Premium agricultural website membership banner.
- `landscape.webp` : Photorealistic panoramic Moroccan countryside rolling hills, vivid green agricultural fields, beautiful soft daylight, distant Atlas mountains, clean pale blue sky in upper half with ample empty space for HTML overlay text, no buildings foreground no people no cattle no text no logo. Premium agricultural website horizontal decorative banner.
