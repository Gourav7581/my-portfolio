# Gourav Rathi — Portfolio

A responsive React portfolio with a procedural React Three Fiber workspace, scroll reveals, accessible navigation, project details and supplied live demo links.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` folder to a static host. No environment variables or backend are required.

## Content

Edit `src/data.js` for projects, skills, education and experience. Contact information is in `src/components/Sections.jsx`. Project previews are explicitly labeled illustrative interface concepts; replace these with real screenshots when available. No GitHub, LinkedIn or resume links are fabricated.

The 3D module loads separately and only mounts canvases near the viewport. Device pixel ratio is capped at 1.5. Reduced motion disables parallax, floating movement and animated scroll; WebGL failures show a text fallback. Fonts use Google Fonts with local sans-serif fallbacks.
