# Phase 6.1 · Full-width cinematic review

20 December 2026 · feature/cinematic-portfolio · Local visual review

[Complete desktop](../artifacts/phase6-1/prod/artifacts/full-desktop.png) · [Complete mobile](../artifacts/phase6-1/prod/artifacts/full-mobile.png) · [Forward and reverse demo](../artifacts/phase6-1/prod/artifacts/forward-reverse.mp4) · [Performance and seek data](../artifacts/phase6-1/prod/artifacts/metrics.json)

## Individual compositions

| Scene | Desktop | Mobile |
|---|---|---|
| 02 About | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-about-stage.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-about-stage.png) |
| 03 Experience | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-experience-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/desktop-experience-section.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-experience-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/mobile-experience-section.png) |
| 04 Projects | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-projects-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/desktop-projects-section.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-projects-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/mobile-projects-section.png) |
| 05 Skills | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-skills-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/desktop-skills-section.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-skills-stage.png) · [Including details](../artifacts/phase6-1/prod/artifacts/mobile-skills-section.png) |
| 06 Resume | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-resume-stage.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-resume-stage.png) |
| 07 Contact | [Stage](../artifacts/phase6-1/prod/artifacts/desktop-contact-stage.png) | [Stage](../artifacts/phase6-1/prod/artifacts/mobile-contact-stage.png) |

## Design and scope

The shared Stage component puts the native film and semantic HTML in the same grid area. It removes the former card frame, radius, shadow and constrained media column. Full width was checked against the layout viewport at 1440 and 390 CSS pixels. No new pinned sections, playback loops, dependencies or animation controller. The approved Hero, Education, project records, skill list, professional history, resume, contact targets and media files were retained.

- About keeps the walking figure on the left and masks the middle of the source toward white behind the right-hand text. The far edge returns to the source to retain the original mark.
- Experience puts a linked timeline over the left charcoal fade. Each entry navigates to the existing responsibilities below, including the internship.
- Projects opens with the coding footage and heading. All six featured works and the filterable 14-project archive follow.
- Skills places the 12 gesture-controlled links to the right of the pointing hand. The heading sits above them and the categorized list follows in HTML.
- Resume keeps the actual thumbnail, preview and download on the left. Contact closes with the original HTML contact and social links over a dark fade. Both retain decoded-frame cue timing.
- Narrow screens stack copy and film. Portrait clips retain their aspect ratio with a short vertical fade. Skills links sit below the image. Stages can exceed one viewport in portrait. No source is stretched or cut to fill a text column.

## Verification

Vite production build passed with 1,776 modules in 6.26 seconds using npm run build -- --outDir artifacts/phase6-1/dist. Gzip sizes in kB were 12.68 main JS (+0.04 versus Phase 6), 8.28 CSS (+0.78) and 45.27 React (unchanged).

Local headless Edge on production preview. All five existing scripts exited successfully. The cinematic test initially sampled a completed seek before the following animation frame had updated the contact cue. It now waits for the rendered cue to agree with decoded time. The original direction, hold, reverse and cue assertions remain. The first visual review also caught a Skills heading overlap and a halo around the About mark. Both were corrected before the final build.

- cinematic-check.mjs passed 35 scene/viewport combinations, both playback directions, intermediate and held frames, rapid jumps, direct anchors, skill positioning and cue reversal. A synthetic error retained the poster. Quick View and reduced motion made zero MP4 requests.
- verify.mjs passed normal and Quick View widths from 320 to 1440, fragment targets, keyboard disclosures, mobile menu dismissal, PDF response and download control.
- hero-check.mjs passed Hero portrait, parallax, reduced motion and Quick View. worlds-check.mjs passed scene order, 6 featured projects, 14 total, 3 company and 11 personal, demo and contact links.
- screenshots.mjs passed. Additional isolated stage exports exclude sticky navigation and the offscreen skip link. The site retains both. Full pages use posters for offscreen media. No runtime errors surfaced in the passing suite.
- SHA-256 matched all 14 masters against the Phase 3.1 inventory and all 14 optimized clips against the Phase 6 build.

| CSS viewport | Phase 6 FCP ms | Phase 6.1 FCP ms | DOM ready ms | Observed layout shift |
|---|---:|---:|---:|---:|
| 1440 × 900 | 228 | 236 | 80.0 | 0 |
| 1280 × 800 | 236 | 544 | 387.4 | 0 |
| 768 × 1024 | 264 | 244 | 111.4 | 0 |
| 390 × 844 | 244 | 248 | 109.5 | 0 |
| 360 × 800 | 236 | 272 | 144.9 | 0 |

One initial MP4, seven unique matching variants per run, at most two attached sources, no horizontal overflow. These are unthrottled local samples. Counts represent URLs and DOM sources, not network bytes or decoder memory.

The initial 1280px first contentful paint of 544ms was unusually slow. Three additional navigations in the same browser measured 224, 224 and 208ms. The first sample remains in the table. A simulated 2G connection produced zero video elements, six stage images and a loaded Hero poster.

The demo uses 259 browser frames at 1280 × 800, encoded at 12 fps for 21.58 seconds. Each of the seven sequences scrolls down and back to the same sampled video time, with cuts between chapters. Example Skills times were 2.000 → 4.875 → 2.000 seconds. It is a visual sample, not a real-time smoothness benchmark.

## Files and limits

- Created src/styles/stages.css and docs/phase-6-1.md.
- Updated src/main.jsx, src/styles/film.css, src/components/cinematic/Scene.jsx, src/components/Projects.jsx, src/sections/{About,Experience,Skills,SkillStage,Resume,Contact}.jsx and scripts/cinematic-check.mjs.
- Generated captures, demo, review helpers, timing logs, frame samples, temporary browser profile and isolated build reside under ignored artifacts/phase6-1/. The previous uncommitted work remains on feature/cinematic-portfolio. No staging, commit, merge, push or deployment.
- The mobile Projects source contains a gray band with its mark. It remains visible. About returns to the original background at the right margin to keep its mark clear. Portrait framing and long copy require vertical scrolling, so text and the gesture may not fit on screen together. No original media was regenerated.
- Physical iOS and Android playback, sustained decode performance, screen-reader review and contrast across every moving frame remain manual checks. No new Lighthouse score is claimed. Await visual approval before any further phase.
