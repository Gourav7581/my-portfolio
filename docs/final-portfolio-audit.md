# Final portfolio audit — Gourav Rathi

22 December 2026 · D:/my-portfolio · main at 45db946 · clean working tree at inspection

**67/100 — invite to a focused technical screen. Hold the production sign-off.** The site makes the role and identity clear, and the tested navigation and media paths work. The largest hiring risk is conflicting résumé information. The largest engineering risks are vulnerable local tooling and high mobile main-thread blocking. No critical exploit on a deployed portfolio was demonstrated.

## Scorecard

Scores are hiring and engineering judgments. Measurements below inform the grades. Lighthouse scores are separate lab results.

| Category | Score | Evidence and deduction |
|---|---:|---|
| UI design | 11/15 | Consistent monochrome hierarchy, portrait and primary actions. Repeated portrait stages dominate smaller screens. A visible tonal seam under the Projects footage weakens the transition. |
| UX | 7/10 | Quick View, direct résumé actions and native disclosures help scanning. The project CTA lands on an introduction and the first detailed evidence sits deep in the page. Changing mode reloads the document. |
| Responsive design | 8/10 | No tested horizontal overflow or layout shift. Tall portrait stages increase scrolling. Physical Safari, small landscape screens and large text remain unverified. |
| Code quality | 10/15 | Section components, central data and a shared playback controller are good boundaries. Fragile project lookups, legacy paths, and missing lint and unit gates reduce confidence. |
| Performance | 10/15 | Small initial JS and excellent desktop lab results. Mobile repeat showed 994 ms blocking and a complete mobile traversal transferred 12.51 MB of video. |
| Project quality | 9/15 | Seven demo/repository pairs resolve. The two lead enterprise examples have limited independently reviewable evidence. Native and backend engineering depth is difficult to assess. |
| Accessibility | 3/5 | Keyboard paths, reduced motion and automated checks passed. Continuous motion lacks an obvious persistent pause action. Dynamic contrast and screen-reader behavior require review. |
| SEO | 4/5 | Meaningful metadata, structured data and robots support. Deployment-specific signals absent from the audited build and content depends on JavaScript. |
| Security | 2/5 | Six affected dependency entries, network-wide development defaults and a forced vulnerable bundler version. Static browser exposure is narrower than the dependency count suggests. |
| Professional branding | 3/5 | Clear target role and coherent identity. Conflicting education and role labels undermine the application. |
| **Total** | **67/100** | **Conditional technical screen** |

## Hiring review

**First impression.** The hero answers who, what role and how to get the résumé immediately. The next recruiter question is “what did you personally ship?” Two HotelOps placements communicate a common product across platforms, but the branded artwork cannot show engineering ownership. ExplorePlace is the strongest public starting point because a reviewer can compare a real visual, live site and source link with the stated React, Node, Express, MongoDB and mapping work.

**Full Stack.** Invite for a junior to early-mid interview. Ask the candidate to trace a real request from UI through validation, authorization, storage and failure recovery, then add a negative test. The portfolio itself is a static React application. It supplies no direct demonstration of backend isolation, migrations, observability or operational ownership.

**React Native.** A conditional screen is reasonable given the stated Android/iOS, notifications, approval flows and release work. Request a permitted walkthrough or small public sample showing navigation, offline/error behavior, platform differences and release troubleshooting. Mobile web emulation establishes responsive CSS only. Employment, dates, hotel count, release ownership and production impact remain self-reported.

**Senior assessment.** The visibility scheduler and browser regression coverage show useful engineering judgment. Senior-level sign-off would require clearer evidence of trade-offs, testing discipline, incident handling and measurable ownership. I would not recommend a senior hire or direct offer from this evidence alone.

**Professional comparison.** Against a qualitative hiring rubric, visual consistency and a dedicated recruiter mode exceed a typical project-link gallery. Strong engineering portfolios surface one inspectable case study immediately, state individual contributions and constraints, demonstrate failure handling and keep credentials consistent. This comparison has no statistical peer sample or percentile ranking.

## Findings by priority

### Critical dependency findings

1. **Local development exposure.** package.json:5–8 binds development and preview to all interfaces. The live npm scan flags [Vite 5.4.4](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) as critical. Restrict local tools to loopback, keep them away from public hosting and upgrade before sharing a server. External reachability depends on the network and firewall. No attack was attempted.
2. **Build environment.** The scan also flags [cross-spawn 7.0.6](https://github.com/advisories/GHSA-w3gc-668g-rf8f) as critical for Windows command handling. Review the transitive dependency chain and update via compatible parents. Confirm with a clean install and repeat audit in CI. These are registry severity ratings. Neither establishes remote execution in a user's browser.

### High

- **Résumé credibility.** public/resume/GouravRathi.pdf, Profile and Education, describes an ongoing second-year MCA and 2024–Present. src/data.js:77 says completed July 2026. The PDF calls the Keen Infotect role React Developer while src/data.js:24 says React Developer Intern. Confirm both against records before changing either source. The extracted columns interleave and date characters are irregular. Test a single-column export with plain-text extraction. This is a parsing risk, with no commercial ATS result. The PDF emphasizes Netflix and Spotify over ExplorePlace. Align the selected projects and thumbnail with the verified current application.
- **Mobile responsiveness under load.** Isolated Lighthouse found 994 ms total blocking time. Style/layout accounted for about 1,675 ms, paint/compositing 581 ms and script evaluation 370 ms of modeled main-thread work. The largest individual task was 783 ms. Profile stage layout, initial reveals and media attachment separately before attributing causality. Compare normal and Quick View on a real mid-range Android device. Target median TBT below 200 ms across five comparable cold runs.
- **Build chain.** package.json:16–18 pins [Rollup 4.21.3](https://github.com/advisories/GHSA-mw96-cpmx-2vgc). npm rates Rollup and source-map-js 1.2.1 high. Review why the override exists, move to compatible patched versions, regenerate the lockfile and retest output and browser flows. Avoid an unreviewed forced upgrade.
- **Hiring evidence.** src/data.js:31–70 and src/components/projects/FeaturedProject.jsx. Add one public end-to-end case study with decisions, tests and failure paths, and one approved native walkthrough. Preserve confidentiality. Confirm authorization for the publicly linked company-classified Nile Job Portal repository. Public accessibility alone does not establish permission.

### Medium

- **Motion controls.** src/components/cinematic/Scene.jsx:20–58 and playback.js:1–36,60–125 in that directory. Muted looping footage is decorative and continues while visible. Provide a keyboard-accessible pause/resume choice that persists between sections and honors reduced motion. Review WCAG 2.2.2 for prolonged motion alongside text. Quick View and reduced motion help, but compliance was not established. Check focus and overlaid text on the brightest and darkest frames, especially partially faded icons in src/styles/skills.css:8–18.
- **Media retention.** The controller pauses inactive clips and retains the playhead. Seven sources remained attached after traversal. Measure decoder and GPU memory over multiple passes on low-memory phones. Consider releasing distant sources only if measurements justify the rebuffering cost. Test re-entry, poster continuity and mobile data usage before changing that policy.
- **Distance to evidence.** src/components/Hero.jsx:15–27, src/styles/stages.css:1–24. Desktop and mobile use 16:9 and 9:16 stages. First featured copy began at document y=3,974 on 1440×900 and y=5,087 on 390×844, roughly 4.4 and 6 viewport heights from the top. The CTA skips preceding sections but still leads into footage. Give recruiters a direct case-study anchor and preserve context when changing modes. Mobile Quick View cut page height from 11,508 to 5,423 CSS px. Desktop normal height was 7,460 px.
- **Fragile content contract.** src/components/projects/FeaturedProject.jsx:5–15,30–35 destructures posters[project.name]. Renaming a featured item without updating that map can throw during render. src/components/projects/ProjectRow.jsx:11–18 also assumes specific data shapes. Use stable IDs, a safe default composition and fixture tests for a renamed project, absent optional fields and company work without links. No current crash observed.
- **Verification gaps.** package.json:5–9 and scripts/browser.mjs. Only one browser command is exposed through npm. Scripts depend on an existing Chrome debugging session at port 9222 and a tab on port 5174. Provide a reproducible runner, lint and focused playback/data tests with CI failures for regressions.
- **Deployment metadata.** index.html and vite.config.js:7–42. The build includes title, description, Open Graph basics, Twitter summary, Person and WebSite JSON-LD, favicon reference and robots support. With PORTFOLIO_ORIGIN absent, canonical, og:url, absolute share image, structured URLs and sitemap were absent. Set only the verified deployment origin, rebuild and inspect the actual share preview and sitemap. The initial root is empty before React runs. Consider prerendering the profile and project summaries for limited crawlers.

### Low

- src/components/Navbar.jsx:14–23 reads section rectangles during scrolling even after the header leaves view. Profile before optimizing. Intersection-based active navigation is an option if the measurements justify it.
- src/App.jsx:8–26 uses document-wide reveal discovery. Scope it to the portfolio root and test late-mounted content. src/components/Projects.jsx:7–16 retains hidden featured markup in Quick View. Conditionally render it if profiling shows unnecessary work.
- src/components/Scene.jsx and src/components/cinematic/Scene.jsx coexist alongside older worlds, hero, src/styles.css and src/polish.css paths. package.json:13 still describes an interactive 3D portfolio. Document the current entry path and prove old imports are unused before pruning. Three, React Three Fiber, Drei and Framer Motion are installed outside the observed active graph. No bundle savings are assumed.
- vite.config.js:45–60 excludes selected public assets during copying. Add a deployment manifest check so future masters or working files cannot silently enter the output. Inspect the bottom edge of the Projects scene at tablet and mobile widths while preserving provenance marks.

## Verification record

Local production output served on loopback in Chrome. Tests used automated viewport emulation. No physical-device, assistive-technology, field analytics or production-host measurements were available.

| Check | Observed result |
|---|---|
| npm.cmd run build -- --outDir artifacts/final-audit/dist | Passed with Vite 5.4.4, 1,780 modules in 5.18 s. 54 output files, 25,767,469 bytes including copied assets. |
| Delivery size | Gzip estimates in kB — React 45.27, app JS 10.84, CSS 8.43, HTML 0.76. Deployment footprint differs from cold transfer. |
| npm.cmd run lint --if-present | Skipped. No configured lint command. No unit-test command found. |
| npm.cmd ls --depth=0 | Passed. React and React DOM 18.3.1. |
| scripts/verify.mjs | Passed. Normal and Quick View, widths from 320 to 1440, anchors, keyboard disclosure, menu Escape, PDF and overflow checks. |
| scripts/worlds-check.mjs and scripts/hero-check.mjs | Passed. Project counts and links, hero behavior and reduced motion. |
| scripts/screenshots.mjs and scripts/cinematic-check.mjs | Passed. Seven stages across 1440×900, 1280×800, 768×1024, 390×844 and 360×800. No observed horizontal overflow. Peak two playing. Checked rapid navigation, pause/return, looping skill cues, error poster and zero MP4 requests in Quick View and reduced motion. |
| axe-core 4.10.3 | Zero reported violations in sampled desktop, mobile and Quick View states. 28, 25 and 24 rules passed respectively. Incomplete items included contrast and autoplay audio. Automated coverage cannot certify accessibility. |
| npm.cmd audit --json --offline=false and repeat with --omit=dev | Both reported 2 critical, 2 high and 2 moderate packages. Moderate entries were esbuild 0.21.5 and semver 6.3.1. The audit graph reported zero dev entries despite manifest devDependencies. Review lockfile classification. Identical totals cannot establish browser reachability. |

The active React path runs from src/main.jsx and src/App.jsx into section components with centralized profile, skills, education and project data. The seven stages share responsive media selection. IntersectionObserver and document visibility govern natural play/pause. Native playback drives gestures without scroll seeking. Data saver and slow connections have static branches; rejected play and load failures fall back to posters. Source inspection confirms the branches. Every network/device combination was not reproduced.

### Lighthouse 12.8.2

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| [Desktop](../artifacts/final-audit/lighthouse-desktop.report.html) | 100 | 100 | 100 | 100 | 364 ms | 492 ms | 0 ms | 0 | 2,011,189 |
| [Mobile concurrent](../artifacts/final-audit/lighthouse-mobile.report.html) | 68 | 100 | 100 | 100 | 1,496 ms | 1,962 ms | 2,607 ms | 0 | 2,048,989 |
| [Mobile isolated](../artifacts/final-audit/lighthouse-repeat.report.html) | 76 | 100 | 100 | 100 | 1,448 ms | 1,984 ms | 994 ms | 0 | 2,048,989 |

The first mobile run overlapped browser work and raised a CPU warning. Use the warning-free repeat as the working baseline. Neither a single repeat nor the perfect desktop result predicts user experience in the field. No field INP or sustained frame-rate result is claimed.

[Additional Chrome measurements](../artifacts/final-audit/prod/extra.log) show MP4 resource transfer rising from 1.80 to 10.02 MB desktop and 1.87 to 12.51 MB mobile after visiting all seven scenes. These sums overlap the initial navigation transfer. Sampled JS heap moved from 2.59 to 2.68 MB desktop and 17.94 to 18.12 MB mobile. The process was reused with injected testing tools. Compare only within each traversal. No forced GC, decoder allocations or GPU memory samples were collected. These deltas cannot prove or exclude a leak.

Visual evidence — [desktop](../artifacts/final-audit/prod/artifacts/full-desktop.png), [laptop](../artifacts/final-audit/prod/artifacts/full-desktop-1280.png), [tablet](../artifacts/final-audit/prod/artifacts/full-tablet.png), [mobile](../artifacts/final-audit/prod/artifacts/full-mobile.png), [Quick View](../artifacts/final-audit/prod/artifacts/quick-view.png). Logs and reports under artifacts/final-audit are local ignored outputs and will not accompany a checkout.

## Project and link inventory

The inspected revision contains **nine** projects, three featured and six additional rows. Quick View lists all nine. Earlier references to fourteen are historical. Confirm the intended publishing list with the owner before treating any omission as a defect.

| Project | Demo | Repository |
|---|---|---|
| HotelOps Web ERP and HotelOps Mobile App | No public demos supplied | No public repositories supplied |
| ExplorePlace | [200](https://best-locations-finder-1.onrender.com/) | [200](https://github.com/Gourav7581/best-locations-finder) |
| Noir Brew | [200](https://noir-brew-eight.vercel.app/) | [200](https://github.com/Gourav7581/noir-brew) |
| Shree Nath Clothes | [200](https://shop-ecommerce-project.onrender.com/) | [200](https://github.com/Gourav7581/shop-ecommerce-project) |
| Chanchal Portfolio | [200](https://chanchal-portfolio-seven.vercel.app/) | [200](https://github.com/Gourav7581/chanchal-portfolio) |
| Nile Job Portal | [200](https://nile-job-portal.onrender.com/) | [200](https://github.com/Gourav7581/nile-job-portal) |
| ShopNest | [200](https://ecommerce-store-msrd.onrender.com/) | [200](https://github.com/Gourav7581/ecommerce-store) |
| Spotify Clone | [200](https://spotify-clone-1leb.onrender.com/) | [200](https://github.com/Gourav7581/spotify-clone) |

[GET log](../artifacts/final-audit/links.log) — [GitHub profile](https://github.com/Gourav7581) returned 200. [LinkedIn](https://www.linkedin.com/in/gourav-rathi-3bb29328b/) returned 999 to automation. Manually confirm signed-out access. No confirmed dead URL in this set. Responses and page titles establish reachability only. No third-party source audit, authenticated transaction, email delivery or telephone call was performed.

The résumé preview and download share src/profile.js:4–5 through src/sections/Resume.jsx:9–15 and src/components/Hero.jsx:22. The PDF returned 200 with PDF MIME type, the download attribute is present and the thumbnail rendered. Browser save dialogs and downstream ATS parsing remain unverified.

## Release decision and roadmap

1. **Before sending applications** — reconcile the résumé, verify the public company links, manually open LinkedIn signed out and confirm the nine-project selection. Recheck the downloaded PDF and thumbnail against the site.
2. **Before network exposure** — restrict tool binding, remediate the audit findings, validate the lockfile and run a clean CI build. Serve only reviewed static output. Check HTTPS, CSP, framing policy, content-type protection, cache headers and byte-range delivery on the intended host. These headers are currently unknown.
3. **Before production approval** — investigate mobile long tasks, measure repeat traversals and add an accessible motion control. Validate keyboard focus, moving contrast, 200% zoom, VoiceOver/Safari and TalkBack/Chrome. Check cold and warm navigation on physical iOS and Android. Supply the real origin and validate search and sharing metadata.
4. **Next engineering iteration** — add typed or validated project fixtures, lint and automated browser orchestration. Surface one full-stack case study and one authorized mobile example. Re-run the same matrix and compare median mobile results.

**Final disposition** — suitable for private portfolio review. Production approval remains pending credential reconciliation, dependency triage, mobile validation and deployment-specific checks. No application files, dependencies or Git history were changed by this audit.
