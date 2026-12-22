# Phase 4 — Scroll-controlled portfolio

20 December 2026 · feature/cinematic-portfolio · Pending visual approval

[Desktop](../artifacts/phase4/prod/artifacts/full-desktop.png) · [Mobile](../artifacts/phase4/prod/artifacts/full-mobile.png) · [Forward and reverse demonstration](../artifacts/phase4/prod/artifacts/scroll-demo.mp4) · [Measurements](../artifacts/phase4/prod/artifacts/metrics.json)

## Scope and baseline

The seven approved clips are connected to document scrolling. Education remains static. The active branch contained earlier uncommitted work, including the original videos. The Phase 2.1 report was available in the conversation, with its screenshots in artifacts/phase2-1. The local project has docs/cinematic-media.md and docs/phase-3-1.md. The existing dev server returned 200 for the entry point and both original active stylesheets. The historical import issue did not recur. An isolated pre-change production build passed with 1,770 modules.

## Architecture and accessibility

The existing manifest supplies every optimized MP4 and poster path. A media query selects the portrait version for phones up to 600 CSS pixels wide and portrait tablets up to 1100 pixels wide. Source changes replace the media instance and detach the old source. Each slot reserves its aspect ratio and uses contain, leaving controls and labels in HTML. In portrait mode text is separated from footage. Only the desktop landscape hero gets a short sticky interval of 52 small viewport height units when height permits. Native scrolling, anchors and the existing project disclosures remain available.

An IntersectionObserver registers nearby frames with a shared animation-frame scheduler. The scheduler reads geometry before writing, ranks actual visibility, and attaches at most two visible sources. There is no speculative offscreen MP4 preload. The next clip can load during a visible overlap. Hidden or offscreen players detach their src and call load to free resources. React cleanup disconnects observers and events. The last nearby player leaving cancels the global animation frame and scroll listeners.

Each target is derived from current scroll position and section bounds, rounded to the nearest 24 fps frame, with the final timestamp one frame before duration. The opening maps from page zero and the ending clamps to the maximum page scroll. Paused inline muted videos never call play. While seeking, the next update waits for seeked and reads the latest scroll position. Metadata and ready-state checks guard seeks. Targets within 0.51 frames are skipped. A poster stays visible until decoded data is ready, with a short opacity transition. A video error or 15-second load/seek timeout retains the poster. Missing posters fall back to the earlier static image. Quick View omits all videos. Reduced motion, Save-Data, reported 2G conditions and missing codec/observer support use stills.

## Scene review

All five viewport runs passed forward, reverse, stop, resume and source checks for each row. The individual screenshots show a sampled scroll position. Full-page captures can show posters outside the viewport because distant players are released.

| Scene | Integration | Desktop | Mobile |
|---|---|---|---|
| Introduction — greeting at right and HTML actions at left | [View](../artifacts/phase4/prod/artifacts/desktop-home.png) | [View](../artifacts/phase4/prod/artifacts/mobile-home.png) |
| About — walking shot beside the 50-hotel ERP introduction | [View](../artifacts/phase4/prod/artifacts/desktop-about.png) | [View](../artifacts/phase4/prod/artifacts/mobile-about.png) |
| Experience — dark timeline with seated developer | [View](../artifacts/phase4/prod/artifacts/desktop-experience.png) | [View](../artifacts/phase4/prod/artifacts/mobile-experience.png) |
| Projects — coding footage above six featured and 14 total projects | [View](../artifacts/phase4/prod/artifacts/desktop-projects.png) | [View](../artifacts/phase4/prod/artifacts/mobile-projects.png) |
| Skills — pointing gesture alongside the existing categorized skills | [View](../artifacts/phase4/prod/artifacts/desktop-skills.png) | [View](../artifacts/phase4/prod/artifacts/mobile-skills.png) |
| Resume — blank sheet with separate PDF thumbnail, preview and download | [View](../artifacts/phase4/prod/artifacts/desktop-resume.png) | [View](../artifacts/phase4/prod/artifacts/mobile-resume.png) |
| Contact — wave with separate email, phone and social links | [View](../artifacts/phase4/prod/artifacts/desktop-contact.png) | [View](../artifacts/phase4/prod/artifacts/mobile-contact.png) |

Projects mobile retains its original gray lower band and provenance mark. The full source is contained without zoom or masking, and project cards are outside the footage. A different full-frame source would be needed to change the band itself.

## Measurements

Local production preview, headless Microsoft Edge, emulated CSS viewports. One run per size, no network throttling. Browser-reported first contentful paint and DOMContentLoaded end in milliseconds. Layout shift is the sum of observed layout-shift entries excluding recent input. These are local samples, not field benchmarks.

| Viewport | Variant | DOM ready | First paint with content | Layout shift | Initial / unique MP4 URLs | Peak attached sources |
|---|---|---:|---:|---:|---:|---:|
| 1440 × 900 | Desktop | 93.8 | 204 | 0 | 1 / 7 | 2 |
| 1280 × 800 | Desktop | 132.8 | 276 | 0 | 1 / 7 | 2 |
| 768 × 1024 | Mobile | 119.2 | 252 | 0 | 1 / 7 | 2 |
| 390 × 844 | Mobile | 113.1 | 240 | 0 | 1 / 7 | 2 |
| 360 × 800 | Mobile | 123.5 | 244 | 0 | 1 / 7 | 2 |

Peak source count measures DOM video elements with src, not hardware decoder allocation. Unique URLs count assets, not HTTP range requests or transferred bytes. No opposite-orientation video was requested within a fixed viewport run. Resizing 390 × 844 to 1280 × 800 switched the hero from portrait to landscape. Local MP4 range request returned HTTP 206, video/mp4 and the requested 1,024 bytes.

## Verification

- Final Vite build passed, 1,773 modules in 5.20 seconds. Main JS 36.04 kB (11.94 gzip), React 140.87 kB (45.27 gzip), CSS 22.85 kB (6.56 gzip). Compared with baseline, compressed main JS grew by 1.97 kB and CSS by 0.81 kB.
- A fresh dev server passed verify.mjs. Production verify.mjs, hero-check.mjs, worlds-check.mjs, screenshots.mjs and cinematic-check.mjs all passed. The final cinematic run is recorded in cinematic-final.log. Earlier tests interrupted smooth anchor scrolling or assumed loading within 550 ms. The final test clicks real anchors, waits for their target and waits for the initial request.
- Checked all 35 combinations for seek direction, pause, return, rapid navigation, anchors, correct source and horizontal overflow. No significant browser errors were reported. Quick View and reduced motion made zero MP4 requests. A synthetic video error verified poster retention and source removal. No physical network outage or hardware decoder failure was induced.
- Existing browser tests cover keyboard activation, Escape, menu, project filters, all 14 entries, six featured projects, six demo links, PDF availability and contact targets. Verified social, demo, email, telephone and PDF URLs in the DOM. External services, actual mail clients and phone calls were not exercised.
- SHA-256 checks matched all 14 masters against Phase 3.1, all 28 built delivery assets against source, and the PDF against the baseline. No top-level master MP4 was in production. No dependency or lockfile changes.

## Files and Git

New source files are src/components/cinematic/playback.js, src/styles/film.css, scripts/cinematic-check.mjs and docs/phase-4.md. Updated src/components/cinematic/Scene.jsx, src/components/cinematic/scenes.js, src/components/cinematic/media.js (comment only), src/components/Projects.jsx, src/sections/Skills.jsx, src/sections/Resume.jsx and src/main.jsx. Earlier work remains uncommitted and several source directories remain untracked. No staging, commit, push, merge, deployment or main-branch modification.

Generated local files are under artifacts/phase4/. baseline/ and dist/ contain the two builds. dev/ and prod/ contain test logs and temporary browser profiles. prod/artifacts/ includes the linked screenshots, [hero](../artifacts/phase4/prod/artifacts/hero.png), [Quick View](../artifacts/phase4/prod/artifacts/quick-view.png), [reduced motion](../artifacts/phase4/prod/artifacts/reduced-motion.png), tablet and laptop views, combined section captures, metrics and demo. demo.mjs and prod/frames/ produced a 73-frame, 1280 × 800, 12 fps demonstration from actual browser captures. It shows the hero advancing from 0 to 7.958 s and reversing to 0. It is a sampled sequence, not a real-time FPS measurement.

## Remaining checks and Phase 5 proposal

Review the gesture timing, clip-to-poster handoff and mobile Projects band. Later-frame posters can change pose during the fade. Physical iPhone Safari and Android Chrome tests remain pending, including low-power mode, slow networks, orientation, decoder memory and dropped frames. Verify byte ranges and caching on the eventual host. After visual approval and device testing, consider a restrained interactive skill overlay aligned to the pointing gesture, with a keyboard and reduced-motion alternative. No Phase 5 interaction has been implemented.
