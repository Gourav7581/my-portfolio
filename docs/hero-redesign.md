# Hero redesign

Only the hero presentation was redesigned. Existing section bodies and navigation remain intact.

The central visual is a photo-derived transparent 2.5D plane, not a rigged human model. Procedural Three.js objects form the foreground desk, laptop with code screen, mug, notebook, books and plant. The original photographed headphones remain on the subject. Mouse/touch pointer input and scroll progress animate different depth layers with bounded interpolation. Mobile uses fewer floating objects, DPR 1 and 128px contact shadows. Rendering pauses offscreen and in hidden tabs. Reduced motion uses demand rendering and disables scene animation.

## Photo asset

Saved asset: `public/gourav-cutout.png` (1330 × 1182, RGBA transparency).
Source: `public/gourav-portrait.jpeg`.
Tool mode: built-in image_gen, background extraction edit.

Final prompt:

> Use case: background-extraction. Edit target: supplied photograph. Produce a genuinely transparent PNG cutout of ONLY the exact same man, including his original hair, glasses, face, beard, white shirt, neck headphones, watch and both arms. Preserve original identity, expression, proportions, photographic texture and pose exactly. Remove red backdrop, chair, desk, laptop, books, mug, notebook and plant. Do not generate a new person, stylize, beautify or change the face. Keep the chin-resting hand and horizontal forearm. Where laptop occludes the lower right torso end the cutout naturally at waist/forearm level; no extra body needed. Frame complete head and upper torso with small transparent margin. No text, shadows, border, checkerboard or colored background. This is an identity-preserving photo extraction for a 2.5D WebGL portrait plane.

The extraction is generative and reconstructs occluded lower clothing; it is not a pixel-identical mask of the source. The original source is preserved.

## Verification

`npm run build` compiles the application. The existing browser harness (`scripts/verify.mjs`) checks seven widths, navigation, overflow, image readiness and console errors. `scripts/hero-check.mjs` checks scene motion, pointer rendering, reduced-motion stability, mobile ordering and touch dispatch. These browser scripts expect a local dev server at port 5174 and a Chromium CDP instance at port 9222. Screenshot evidence is saved under `artifacts/` (gitignored). No 60 FPS guarantee is made; actual frame rate depends on the device.
