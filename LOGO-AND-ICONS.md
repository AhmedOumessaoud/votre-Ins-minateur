# Logo et navigation mobile

Logo proposé généré avec l’outil Imagegen intégré : `public/assets/cia-logo.png` (source livrée), `public/assets/cia-logo.webp` (version web), `public/favicon.ico`. Il est utilisé dans le bandeau mobile, le header bureau et les pieds de page. Il s’agit d’une nouvelle proposition inspirée du visuel fourni.

Prompt final :

> Use case logo-brand. Create a polished agricultural cooperative circular logo, closely inspired by the user's CIA emblem visual identity: clean white round badge, thin dark forest green circular outline, bold elegant large interwoven serif letters "CIA" centered in deep forest green, small stylized cow head integrated above the letters, subtle green leaves at the bottom. Top circular Arabic text exactly "تعاونية التلقيح الاصطناعي". Bottom circular French text exactly "Coopérative d’Insémination Artificielle". Crisp flat vector-like branding, exceptionally legible, balanced circular typography, no shadows, no gradients, no mockup. Square 1024x1024, white background. This is a newly generated proposed brand logo, not an assertion of official accreditation.

WhatsApp et Facebook utilisent les tracés de marque de Simple Icons, dans `src/BrandIcons.tsx`. La vache utilise Phosphor Icons ; les pictogrammes de services utilisent Lucide. Aucun caractère emoji n’est utilisé comme icône.

Sur mobile, le header affiche uniquement le bouton à trois traits. Il ouvre les huit liens et le sélecteur AR/FR. Un clic sur un lien ou la touche Échap ferme le menu. La préférence de langue reste enregistrée.

La compilation régénère aussi `standalone/app.js` et `standalone/app.css` pour l’ouverture directe de `index.html`.
