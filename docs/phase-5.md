# Phase 5 visual review

20 December 2026 · feature/cinematic-portfolio · Local review only

## Implementation

- The desktop opening holds for 22svh, down from 52svh. The mask, headline size, staggered copy, CTA depth and scroll arrow separate the left column from the subject. The line between 01 and 07 tracks the opening clip. Native scrolling and anchors still drive navigation.
- About uses a lighter transition and a one-time entrance for the fixed ≈50 hotels figure. The walking shot keeps its full frame. Experience uses a viewport band to highlight timeline entries and staggers the responsibilities. Both roles and the internship label are unchanged.
- The six featured device compositions retain their branded artwork, show descriptions where verified and expose stack tags before expansion. Native disclosures retain the detailed lists. The archive still contains 14 records, three company and eleven personal. No new URLs or professional skills.
- The existing controller reads currentTime once a frame is available after seeking. It maps each cue through a clamped smoothstep, updates local CSS variables and resets them on release. The default is fully visible. No extra RAF loop, playback timer, autoplay, animation library or dependency. Quick View skips media and the overlay. Still mode keeps the links and categorized HTML. Existing slow-connection, data-saving, timeout and error fallbacks remain.
- The real first-page preview moves independently of the filmed paper. The filename, PDF preview and download remain actionable throughout. Contact copy moves 16px and brightens from 76% to full opacity, with immediate full visibility on focus. The social links and footer use short hover feedback.

## Gesture calibration

I sampled both optimized cuts of scenes 05–07 at two frames per second. The six contact sheets are in artifacts/phase5/ using the scene number, slug and variant. Times below are video seconds, independent of scrolling speed.

| Scene | Desktop | Portrait |
|---|---|---|
| Skills | Hand rises around 1.25s and points right by 1.75s. Fingertip near 56% width. Grid spans 60–95% width and 14–77% height. First cue 1.45s, last finishes 3.43s. | Hand points right by about 2s, reaching 84% width. Two rows below the image keep both hands clear. 1.65–3.63s. |
| Resume | Paper rises around 1.25s and is presented to the left by 3.75s. Preview 1.25–3.45s. | Paper lifts in front of the torso and the palm opens underneath. Preview 1.40–3.60s. |
| Contact | Hand lifts around 1.25s. Copy settles by 2.40s. | Hand lifts slightly later. Copy settles over 1.45–2.60s. |

The 12 skill links start 130ms apart and each takes 550ms of footage. Each targets its matching HTML skill. Reverse seeks retract the grid. The final pose holds the links. On short phones the document and contact information can scroll above the portrait during the gesture.

## Production measurements

Local headless Edge on Vite preview. Single samples in milliseconds, without throttling. Phase 4 values come from [the preceding report](phase-4.md). Small changes in either direction can reflect run variance.

| CSS viewport | DOM ready 4 → 5 | First contentful paint 4 → 5 | FCP change |
|---|---:|---:|---:|
| 1440 × 900 | 93.8 → 78.2 | 204 → 208 | +4 |
| 1280 × 800 | 132.8 → 83.6 | 276 → 252 | −24 |
| 768 × 1024 | 119.2 → 120.2 | 252 → 264 | +12 |
| 390 × 844 | 113.1 → 111.5 | 240 → 224 | −16 |
| 360 × 800 | 123.5 → 93.6 | 244 → 208 | −36 |

All five retained zero observed layout shift excluding recent input, one initial and seven unique optimized MP4 URLs, no opposite variant, and a peak of two video elements with src. URL counts do not measure range requests, transferred bytes or decoder memory. [Raw samples](../artifacts/phase5/prod/artifacts/metrics.json)

Vite 5.4.4 built 1,775 modules in 7.61s with npm run build -- --outDir artifacts/phase5/dist. Main JS 39.08 kB (12.96 gzip, +1.02), CSS 26.78 kB (7.40 gzip, +0.84), React 140.87 kB (45.27 gzip, unchanged). No build warnings.

## Verification

All five production scripts passed. The first run exposed an invalid progress-meter reference outside Home. I corrected the lookup and rebuilt before rerunning the full suite.

- cinematic-check.mjs passed 35 scene/viewport combinations, forward/hold/reverse and intermediate seeks, cue progression and reversal, icon geometry at desktop and phone capture sizes, rapid jumps, direct anchors, source limits and horizontal overflow. Quick View and reduced motion requested zero MP4s. A synthetic video error retained the poster and released the source.
- verify.mjs checked standard and quick layouts from 320 to 1440px, keyboard disclosure activation, menu Escape, fragment targets, download presence and PDF response type.
- hero-check.mjs verified portrait loading, pointer response, reduced motion and Quick View. worlds-check.mjs verified the scene order, featured count, filters, disclosures, six archive demo links and mail/telephone targets.
- screenshots.mjs captured responsive and full-page views. No runtime or browser log errors surfaced in the successful runs. All 14 original SHA-256 hashes matched Phase 3.1 and the PDF matched the Phase 4 build.
- A fresh development server also passed verify.mjs. A separate keyboard check activated the first technology link with Enter and confirmed focus moved to skill-React.js without errors. git diff --check passed.

## Review files

All captures are local under artifacts/phase5/prod/artifacts/. Full-page captures use posters for offscreen media. The [seven-scene demo](../artifacts/phase5/prod/artifacts/phase5-demo.mp4) assembles 126 browser frames at 1280 × 800 and 9 fps, 14 seconds total. It samples forward movement within each scene and cuts between chapters. It cannot measure real-time smoothness.

- [Hero](../artifacts/phase5/prod/artifacts/desktop-home.png) · [Full desktop](../artifacts/phase5/prod/artifacts/full-desktop.png) · [Full mobile](../artifacts/phase5/prod/artifacts/full-mobile.png)
- [Desktop skills](../artifacts/phase5/prod/artifacts/desktop-skills.png) · [Phone skills](../artifacts/phase5/prod/artifacts/mobile-skills.png) · [Featured projects](../artifacts/phase5/prod/artifacts/featured-projects.png)
- [Desktop resume](../artifacts/phase5/prod/artifacts/desktop-resume.png) · [Phone resume](../artifacts/phase5/prod/artifacts/mobile-resume-preview.png) · [Quick View](../artifacts/phase5/prod/artifacts/quick-view.png) · [Reduced motion](../artifacts/phase5/prod/artifacts/reduced-motion.png)

## Files and Git

Phase 5 modified src/App.jsx, src/main.jsx, src/components/cinematic/Scene.jsx, src/components/cinematic/playback.js, src/components/projects/ProjectCard.jsx, src/sections/Skills.jsx, src/sections/Resume.jsx, src/sections/Contact.jsx, src/styles/film.css and scripts/cinematic-check.mjs. Added src/sections/SkillStage.jsx, src/styles/refinement.css and docs/phase-5.md. Generated files in ignored artifacts/phase5/ include frame sheets, demo.mjs, prod/frames/, dist/, browser profiles, captures, test logs and metrics.

Branch feature/cinematic-portfolio remains dirty with earlier work. Git lists tracked changes in index.html, vite.config.js, scripts/{hero-check,screenshots,verify,worlds-check}.mjs, src/{App.jsx,data.js,main.jsx}, src/components/{Hero,Navbar,Projects,Sections,UI}.jsx and src/components/worlds/{ContactTerminal,SceneView}.jsx. Untracked paths include docs/{cinematic-media,phase-3-1,phase-4,phase-5}.md, public/{cinematic/,gr.svg,resume/preview.png}, scripts/{browser,cinematic-check}.mjs, src/components/{cinematic/,projects/}, src/profile.js, src/sections/ and src/styles/. No staged changes, commit, push, merge, deployment or edits on main.

## Outstanding

No authentic project captures found in public or src. Supply publication-approved desktop screenshots for HotelOps Web ERP, Nile Job Portal, ExplorePlace, Gourav Music Studio and Noir Brew, plus a portrait HotelOps Mobile App capture. Use sanitized, authorized data only. Noir Brew retains its verified type without an inferred stack or case study.

Physical Android Chrome and iPhone Safari, real slow networks, low-power mode, hardware decode performance, external service availability, email and phone apps and eventual hosting behavior remain untested. Review mobile document timing and poster-to-video pose changes before production approval. Work stops at Phase 5 for visual review.
