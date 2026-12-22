# Phase 6 · Production readiness

20 December 2026 · feature/cinematic-portfolio · Local review only

**Decision** — Ready for visual and content review. Release approval remains pending. No deployment, staging, commit, push, merge or change to main.

## Evidence

[Desktop](../artifacts/phase6/prod/artifacts/full-desktop.png) · [Mobile](../artifacts/phase6/prod/artifacts/full-mobile.png) · [Skills](../artifacts/phase6/prod/artifacts/desktop-skills.png) · [Resume](../artifacts/phase6/prod/artifacts/desktop-resume.png) · [Seven-scene demonstration](../artifacts/phase6/prod/artifacts/phase6-demo.mp4)

Full-page captures show posters outside the viewport. The 14-second demonstration uses 126 actual browser samples at 1280 × 800 and 9 fps with cuts between scenes. Use it to inspect composition and timing, not real-time frame rate. Reverse seeking was verified separately.

[Desktop Lighthouse](../artifacts/phase6/prod/artifacts/lighthouse-desktop.report.html) · [Mobile Lighthouse](../artifacts/phase6/prod/artifacts/lighthouse-mobile.report.html) · [axe results](../artifacts/phase6/prod/artifacts/accessibility.json) · [Transfer and heap samples](../artifacts/phase6/prod/artifacts/performance.json) · [Cinematic metrics](../artifacts/phase6/prod/artifacts/metrics.json)

## Implementation and content

- Preserved the seven scenes, native scrolling, grayscale design, 14 project records, all existing URLs, six featured layouts and Quick View. Shortened desktop sticky travel from 22 to 18svh and reduced mobile resume spacing. Animated mode uses 14 new first-frame WebPs derived from the optimized clips. Static modes retain the previous curated posters. The first decoded frame fades in over 260ms after the current seek settles. Direct jumps can still land on a different pose.
- Each video starts with preload none. The controller enables loading only for the selected visible sources, releases unused sources and respects the two-source ceiling. A reported 3G or slower connection, Save-Data, reduced motion or missing decoder selects stills. Browsers without connection signals rely on the posters, error handling and timeout.
- The skills stage uses a local monochrome sprite from [Simple Icons 11.15.0](https://github.com/simple-icons/simple-icons/tree/11.15.0/icons) under CC0. React Native shares the React mark with an RN label. Twelve named links lead to the full HTML list. Focus uses a contrasting double ring.
- Reworded HotelOps Web, Nile Job Portal and Gourav Music Studio using existing feature lists. Moved the existing HotelOps Mobile description into its data record. Company and personal labels are emphasized. No project content was inferred from demo availability. No new company screenshots were introduced.
- To supply authentic artwork, place approved sanitized images in public/projects/ and set screenshot on the corresponding featured project in src/data.js to its root-relative path. Use landscape for HotelOps Web ERP, Nile Job Portal, ExplorePlace, Gourav Music Studio and Noir Brew, portrait for HotelOps Mobile App. The branded device artwork remains when the field is missing or loading fails. Authentic media remains outstanding.
- The real preview starts at 1.45s desktop or 1.35s portrait and settles 1.55s later. The preview and download paths come from src/profile.js. Replace public/resume/GouravRathi.pdf and public/resume/thumbnail.webp together after approval, or update resume and thumbnail there. Keep a portrait first-page thumbnail around 276px wide and check old cached copies. Original preview.png and PDF remain local. Thumbnail size fell from 141,356 to 16,582 bytes.

## Search and sharing

Reviewed the single H1, H2 sections, H3 subheadings, native disclosures, navigation, skip link, footer and GR SVG favicon. Retained the accurate name-and-role title. Updated the description, Open Graph and Twitter card metadata. The HTML build inserts Person and WebSite JSON-LD using the profile and social URLs. No private contact fields were added to structured data.

The production build writes robots.txt allowing crawling. With no approved origin, canonical, og:url, absolute sharing image URLs, sitemap.xml and the robots sitemap directive are deliberately absent. Set PORTFOLIO_ORIGIN to the approved HTTPS origin without a trailing slash for a clean build. This enables those fields and a one-URL sitemap, excluding anchors and Quick View. Verify this conditional output and social previews on the actual host. A local SEO score cannot verify indexing.

## Verification

Vite 5.4.4 production build passed with 1,775 modules in 10.99 seconds using npm run build -- --outDir artifacts/phase6/dist. Main JS 38.29 kB (12.64 gzip, down 0.32 from Phase 5), CSS 27.28 kB (7.50 gzip, up 0.10), React 140.87 kB (45.27 gzip, unchanged). The SVG sprite is a separate 16,037-byte asset. No project dependencies or lockfile changed. Audit-only tools were installed under ignored artifacts/phase6/tools.

Headless Edge on local Vite preview, emulated CSS sizes. Production verify.mjs, hero-check.mjs, worlds-check.mjs, screenshots.mjs and cinematic-check.mjs passed. A fresh development verify.mjs passed. The initial fixed-delay cinematic sample read a stale reverse position. The test now waits for rendering frames and cue initialization. See cinematic-final.log for the successful rerun. No browser exceptions or error logs surfaced on the passing runs.

| Viewport | Variant | Phase 5 FCP ms | Phase 6 FCP ms | DOM ready ms | Layout shift |
|---|---|---:|---:|---:|---:|
| 1440 × 900 | Desktop | 208 | 228 | 86.1 | 0 |
| 1280 × 800 | Desktop | 252 | 236 | 61.4 | 0 |
| 768 × 1024 | Portrait | 264 | 264 | 103.0 | 0 |
| 390 × 844 | Portrait | 224 | 244 | 121.9 | 0 |
| 360 × 800 | Portrait | 208 | 236 | 100.2 | 0 |

These single unthrottled local samples show mixed results, including a 28ms increase at 360px. Repeat on real hardware. All 35 combinations passed forward, hold, reverse and intermediate time checks. Tested gestures, rapid jumps, native anchors, zero horizontal overflow, one initial MP4, seven unique matching variants, peak two attached sources, zero MP4s for reduced motion and Quick View, synthetic video error recovery and a simulated 2G signal with zero media bytes. This does not establish dropped-frame behavior or physical network resilience.

### Lighthouse 12.8.2

| Profile | Performance | Accessibility | Best practices | SEO | LCP | Blocking time | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 100 | 100 | 100 | 100 | 0.5s | 0ms | 0 |
| Mobile | 95 | 100 | 100 | 100 | 2.0s | 240ms | 0 |

Lighthouse warned of a slower-than-expected host CPU on mobile. Local capture activity may also affect timing. Follow up on early discovery of the hero image, responsive image sizing, blocking CSS and mobile main-thread work. Avoid unconditional preloads that would load the wrong variant or bypass Quick View.

### Transfers, cache and memory

CDP network samples on 1440 × 900 used a cleared cache followed by a warm navigation. Cold initial transfer was 1,944,046 bytes including 1,801,330 media bytes. Warm initial transfer was 114,013 bytes including 145 media bytes. Warm traversal through seven scenes and back totaled 7,334,806 bytes including 7,220,938 media bytes. These are observed encoded transfers including range responses over a bounded sampling window, not the total size of every asset. Preview returned HTTP 206 for media and Cache-Control no-cache. Revalidate HTML and stable filenames, enable byte ranges, compress text and use long immutable caching only for versioned files on the final host.

Sampled JS heap ranged from 5.64 to 7.04 MB during the desktop traversal, returning to 5.70 MB at Home. This excludes GPU surfaces, video decoder memory and native buffers. No long-duration leak conclusion is possible.

### Accessibility and interaction

Axe 4.10.3 WCAG A/AA checks returned zero automatic violations for 1440 desktop, 390 mobile and 390 Quick View, with 28, 27 and 26 rules passing. Contrast had incomplete checks on complex backgrounds. Solid color pairs #111 on white, #666 on white, #666 on #f5f5f5 and #bbb on #161616 exceed 4.5:1. Review moving-frame contrast manually. Tab exposed the skip link with a 3px outline. Enter moved focus from the React icon to its HTML item with a visible outline. All twelve SVGs rendered and destinations matched. Verified Enter/Space disclosures, menu Escape, direct anchors, 3 company / 11 personal / 14 total filters, six featured projects, six demo links and Quick View. PDF preview anchors point to the local PDF with a successful PDF response. A real browser download matched its SHA-256 hash. Native PDF viewer rendering and actual email/phone clients remain manual.

## Link inventory

Public GET requests followed redirects. HTTP 200 confirms the response, not application backends, authentication or ownership. The current records expose no per-project GitHub URL. No confirmed broken URLs were found.

| Destination | Result |
|---|---|
| [GitHub profile](https://github.com/Gourav7581) | 200, matching profile title |
| [LinkedIn profile](https://www.linkedin.com/in/gourav-rathi-3bb29328b/) | 999, automated request blocked, verify manually |
| [Nile Job Portal](https://nile-job-portal.onrender.com/) | 200 |
| [ExplorePlace](https://best-locations-finder-1.onrender.com/) | 200, generic React App title, confirm rendered identity manually |
| [Gourav Music Studio](https://gourav-music-studio-1.onrender.com/) | 200 |
| [CodeBuddy](https://service-portal-1-r55e.onrender.com/) | 200 |
| [ShopNest](https://ecommerce-store-msrd.onrender.com/) | 200 |
| [Spotify Clone](https://spotify-clone-1leb.onrender.com/) | 200 |
| Resume, email, telephone and internal anchors | PDF downloaded and matched, contact schemes and fragment targets checked |

## Files and Git

Phase 6 modified index.html, vite.config.js, scripts/cinematic-check.mjs, src/data.js, src/profile.js, src/components/Hero.jsx, src/components/cinematic/{Scene.jsx,media.js,playback.js,scenes.js}, src/components/projects/ProjectCard.jsx, src/sections/{Resume.jsx,SkillStage.jsx} and src/styles/{film.css,refinement.css}.

Created docs/phase-6.md, public/technology.svg, public/resume/thumbnail.webp and public/cinematic/opening/scene-{01-introduction,02-about,03-experience,04-projects,05-skills,06-resume,07-contact}-{desktop,mobile}.webp. Ignored local evidence includes artifacts/phase6/{audit.mjs,perf.mjs,demo.mjs,tools/,cache/,dist/,dev/,prod/}, browser logs, profiles, test download, frames, reports and screenshots.

The branch retains earlier uncommitted work. Git lists 16 modified tracked files plus untracked documentation, assets, scripts and source directories. No staged changes. git diff --check passed with Windows line-ending notices. Review untracked paths before any future release. The isolated production output contains 53 files totaling 25,883,850 bytes. Fourteen optimized MP4s total 22,672,214 bytes, largest scene-03-experience-mobile.mp4 at 2,833,194 bytes. Fourteen original masters totaling 38,164,503 bytes are excluded. Master hashes matched Phase 3.1. Optimized clips and PDF matched Phase 5. No watermark edits. Old favicon.svg and preview.png are excluded from the build. Never upload the repository or artifacts tree.

## Production checklist

- [x] Production build, responsive browser suite, desktop and mobile Lighthouse, automated accessibility and PDF download.
- [x] Verify project counts, internal navigation, static fallbacks, source limits, clip integrity and deployment exclusions.
- [ ] Approve final visual presentation, professional details, public contact information and existing PDF or supply the replacement.
- [ ] Manually confirm LinkedIn, ExplorePlace identity and live demo workflows. Supply approved screenshots if available.
- [ ] Test physical iPhone Safari and Android Chrome, real slow networks, orientation changes, battery-saving modes, decode stability and scroll smoothness.
- [ ] Check screen readers, zoom, focus and contrast across moving footage, plus native document and contact actions.
- [ ] Supply the production origin, rebuild cleanly and validate canonical URL, sitemap, sharing cards, caching, range support and security headers on the chosen host.
- [ ] Review the complete working tree and obtain explicit release approval. No Phase 7 work has started.
