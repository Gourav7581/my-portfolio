# Section-specific 3D scenes

The shared scene host lives in `src/components/worlds/SceneView.jsx`. It lazy-loads the WebGL renderer, unmounts offscreen canvases, pauses rendering in hidden tabs, caps DPR at 1.35 (1 on mobile), and listens for reduced-motion preference changes. Canvas labels use small generated textures instead of downloaded font/model assets.

- Hero: retained photo-based 2.5D workspace; separate foreground, avatar, laptop and background parallax.
- About: connected code architecture, pulsing links, travelling data points and pointer/keyboard node inspection.
- Skills: six category buttons update the visible technology graph; supports hover, focus and click/touch selection.
- Experience: scroll-linked 3D route and active company cards, keeping every responsibility visible.
- Projects: travel map with route and pins; headphones and waveform; recruitment browser and resume flow. Smaller projects retain lightweight perspective effects.
- Education: floating BCA/MCA knowledge stack, cap, code laptop and learning document linked to the cards.
- Contact: typing developer terminal and an email-opening response. The real mailto URL remains the action; no social URLs were invented.

Project scenes remain labeled as illustrative concepts, not actual application screenshots. Music animation is decorative and does not play audio. The learning document does not represent an additional certification.

## Checks

`npm run build` builds for production. `scripts/worlds-check.mjs` uses the local CDP browser on port 9222 and the Vite server on port 5174. It checks every scene, six skill categories, keyboard controls, education linkage, 40 section/viewport combinations, animation, reduced-motion stability and email feedback. The test intercepts the external email launch, so it does not open a mail client or send email. Reports and screenshots are written to the ignored `artifacts` directory.

Frame rate varies by device. The Three.js core is lazy-loaded but still triggers Vite's large-chunk advisory; no additional model files or heavy post-processing were introduced.
