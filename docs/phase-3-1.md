# Phase 3.1 — Cinematic asset validation and development stability

20 December 2026 · feature/cinematic-portfolio · No playback, commits or deployment

## Decision

All 14 MP4 masters are intact. All 14 derivatives and 14 WebP posters passed local validation. Review the [poster contact sheet](../artifacts/phase3-1/poster-review.jpg) before integration. Each row represents one scene in numerical order, desktop left and mobile right. The Projects mobile band and the original CSS error deserve particular attention.

## Development investigation

The existing Vite server on port 5173 returned HTTP 200 and transformed the current main module and both CSS imports. A second clean server on 5174 returned 200 for all three files, logged no Vite errors and passed scripts/verify.mjs. Both relative imports resolve with matching names and case. The original terminal message was unavailable and the failure did not recur. There is no confirmed historical root cause or CSS fix. No stylesheet or application import was changed. The earlier migration replaced imports of src/styles.css and src/polish.css with src/styles/foundation.css and src/styles/cinematic.css. The latter two are untracked. A checkout with only the new entry point would be incomplete. Preserve these files together when versioning. If the error recurs, capture the exact error, importer path, working directory and Vite launch command before editing.

## Measured inventory

All inputs are H.264 yuv420p, 24 fps, one AAC stereo 48 kHz stream and one video keyframe at frame 0. Each source GOP spans the full 144 or 192 frames. All outputs retain the input frame size, duration and frame count, use H.264 yuv420p at 24 fps, have no audio, and have keyframes at 0, 12, 24 and every 12 frames thereafter (0.5 s). MP4 moov precedes mdat in every output. Aspect ratios are derived from pixel dimensions. Bitrates below are container averages in decimal kb/s, including audio on the source side. Poster frames are zero-based, at original resolution.

| Original and optimized basename | Size and aspect | Time / frames | Original bytes / kb/s | Web bytes / kb/s | Saved | Poster frame / bytes |
|---|---|---|---|---|---|---|
| scene-01-introduction-desktop.mp4 | 1280×720 16:9 | 8s / 192 | 3064229 / 3048 | 1800966 / 1801 | 41.2% | 179 / 56440 |
| scene-01-introduction-mobile.mp4 | 720×1280 9:16 | 8s / 192 | 3126818 / 3110 | 1868685 / 1869 | 40.2% | 12 / 56606 |
| scene-02-about-desktop.mp4 | 1280×720 16:9 | 8s / 192 | 3042499 / 3026 | 1678337 / 1678 | 44.8% | 12 / 38330 |
| scene-02-about-mobile.mp4 | 720×1280 9:16 | 8s / 192 | 3220340 / 3203 | 1835192 / 1835 | 43.0% | 12 / 47594 |
| scene-03-experience-desktop.mp4 | 1280×720 16:9 | 6s / 144 | 2261560 / 2997 | 1086837 / 1449 | 51.9% | 131 / 48818 |
| scene-03-experience-mobile.mp4 | 1080×1920 9:16 | 6s / 144 | 2374769 / 3158 | 2833194 / 3778 | -19.3% | 131 / 137436 |
| scene-04-projects-desktop.mp4 | 1280×720 16:9 | 8s / 192 | 2945199 / 2930 | 1711020 / 1711 | 41.9% | 12 / 54620 |
| scene-04-projects-mobile.mp4 | 720×1280 9:16 | 8s / 192 | 2883340 / 2868 | 1689507 / 1690 | 41.4% | 12 / 59072 |
| scene-05-skills-desktop.mp4 | 1280×720 16:9 | 6s / 144 | 2389313 / 3166 | 1242168 / 1656 | 48.0% | 131 / 52826 |
| scene-05-skills-mobile.mp4 | 720×1280 9:16 | 6s / 144 | 2553632 / 3384 | 1402046 / 1869 | 45.1% | 131 / 62822 |
| scene-06-resume-desktop.mp4 | 1280×720 16:9 | 6s / 144 | 2264245 / 3000 | 1132786 / 1510 | 50.0% | 131 / 49368 |
| scene-06-resume-mobile.mp4 | 720×1280 9:16 | 6s / 144 | 2581786 / 3421 | 1419215 / 1892 | 45.0% | 131 / 62924 |
| scene-07-contact-desktop.mp4 | 1280×720 16:9 | 6s / 144 | 2647625 / 3508 | 1375648 / 1834 | 48.0% | 131 / 50702 |
| scene-07-contact-mobile.mp4 | 720×1280 9:16 | 6s / 144 | 2809148 / 3722 | 1596613 / 2129 | 43.2% | 131 / 73380 |

Originals total 38,164,503 bytes. Web clips total 22,672,214 bytes, saving 15,492,289 bytes (40.6%). Posters add 850,938 bytes. Combined cinematic delivery assets total 23,523,152 bytes before selective loading. These are disk sizes, not startup transfer measurements. Experience mobile grew because preserving 1080p detail while adding frequent independent frames costs more bits. All other sources are 720p. Desktop masters are below the recommended 4K capture and 1080p delivery sizes. Mobile clips except Experience are at the guide’s lighter 720×1280 size. All durations match the guide.

## Encoding decision and review

FFmpeg and FFprobe were absent from PATH. The local Playwright binary lacked the required encoders. No system installation or app dependency was added. Portable npm registry archives for @ffmpeg-installer/win32-x64 4.1.0 and @ffprobe-installer/win32-x64 5.1.0 were checked against SHA-512 package integrity before extraction. The FFmpeg binary reports N-92722-gf22fcd4483 and FFprobe reports 2023-02-13-git-2296078397. These are older binaries for this isolated local run. A separate incomplete tools.zip failed verification and was never used. Use maintained media tools for future processing.

Three-second comparisons used x264 medium with a fixed 12-frame GOP. Each cell gives bytes and mean SSIM relative to the source. Higher SSIM indicates closer structural similarity, not a guarantee of facial detail.

| Sample | CRF 18 | CRF 21 | CRF 23 |
|---|---|---|---|
| Introduction desktop | 1,014,138 / .99491 | 697,146 / .99309 | 539,153 / .99171 |
| Experience mobile | 1,921,589 / .99630 | 1,374,674 / .99490 | 1,079,410 / .99365 |

CRF 21 kept more detail than 23 while saving about 28–31% against 18 on these samples. Final settings were libx264 medium, CRF 21, 24 fps, closed regular 12-frame GOP with scene-cut keyframes disabled, yuv420p, no audio and fast start. No scaling, cropping, masking or watermark removal. WebP quality 92 posters came directly from original frames. Frame 12 is 0.50 s, 131 is 5.46 s, 179 is 7.46 s. Non-opening posters may need a crossfade or separate first-frame preload for a seamless start.

## Framing review

For each video the local review strips show first, 0.5 s, midpoint, near-end and last frames. This was a sampled review, not an exhaustive frame-by-frame privacy or identity audit. Some source gestures and headroom differ from the [shot guide](cinematic-media.md). Preserve edge marks, avoid overlaying them, and prefer copy outside the frame on phones.

| Scene | Desktop observation and recommendation | Mobile observation and recommendation |
|---|---|---|
| 01 | Head resting on hand, then greeting, then smile. Hair approaches top. Keep left 44% clear for copy. | Frontal opening, reach and closer ending. Top clearance falls below 30%. Use upper 15% or external copy. |
| 02 | Walk on left. Shoes touch frame edge, and frosted glass carries a reflection. Use upper right 40% with contrast backing. | Feet approach or cross lower edge. Place copy below the video. |
| 03 | Laptop extends left. Ends facing camera. Use upper left 44%. | 1080p, laptop occupies lower region. Use separate copy. |
| 04 | Typing against busy monitors. Small text appears defocused in samples. Keep copy outside or shield upper left 30%. | Persistent light gray band over about the bottom 22% includes a provenance mark. Preserve it. Consider a new full-frame source if undesirable. |
| 05 | Finger extends beyond planned midpoint and stays raised. Reserve upper right 39%. | Finger crosses center and stays raised, with limited headroom. Use external copy. |
| 06 | Blank sheet moves farther left than planned. Reserve left 40%. | Sheet and hand approach left edge. Put controls outside. |
| 07 | Wave moves toward left, then lowers to a smile. Use left 35%. | Hand approaches left edge. Keep copy below the portrait. |

## Files and validation

- Modified vite.config.js only for build-time public asset copying. Vite’s default copy is disabled and a build-only plugin copies public assets except direct cinematic/*.mp4 masters. Local dev still exposes public files. Serve only the built distribution in production.
- Created src/components/cinematic/media.js with seven scene IDs, names, desktop/mobile paths, duration, fps, dimensions, aspect, subject anchors, safe placement, poster frame and fallbacks. It is deliberately separate from the active scenes.js. The approved UI and existing static fallbacks still render.
- Created public/cinematic/optimized/ with the 14 exact MP4 names above and public/cinematic/posters/ with the same 14 stems ending in .webp. Created this report at docs/phase-3-1.md.
- Ignored artifacts/phase3-1/ contains original hashes, input/output and per-clip JSON, five-frame JPEG strips, poster-review.jpg, portable tools and downloads, test encodes, score logs, check.ps1, evaluate.ps1, process.ps1, validate.mjs, dev/ and prod/ logs and browser profiles, production screenshots and dist/. No resume or original media changed.
- Before/after SHA-256 checks passed on 14 masters. Full FFmpeg decoding of source video and audio, web video and all WebPs completed without reported decode errors. The manifest validator checked 28 paths, dimensions, frame timing, keyframe indices, fast-start ordering, output file hashes, exclusion of masters and the copied PDF.
- Production build passed with 1,770 modules and no build warnings. The three emitted JS/CSS files match Phase 2.1 SHA-256 hashes exactly. Production verify, hero-check, worlds-check and screenshots scripts all exited 0 in headless Edge. The responsive checks cover 1440, 1280, 1024, 900, 851, 768, 480, 390, 375 and 320 px in standard and quick modes, keyboard disclosure, menu dismissal, section anchors, resume, project filtering and motion preferences. No browser errors reported. Physical phones and real scroll-video seeking are untested.
- Git remains on feature/cinematic-portfolio with the existing uncommitted work, no staging or commits. Masters and derivatives are untracked. Keep masters backed up outside deployment and use a scoped local ignore for /public/cinematic/*.mp4 after agreeing on source control. Track derivatives separately or publish them to versioned media storage. Avoid a blanket MP4 ignore. Do not publish the repository root or Vite dev server.

## Phase 4 proposal, pending approval

1. Keep the static layout for quick view. Select one orientation before assigning a URL. Use the poster for reduced motion, constrained connections, slow loads and decode failures, with the approved static layout if the poster fails.
2. Prototype only Introduction. Reserve intrinsic aspect ratio and use contain with the manifest anchors. Keep text outside unsafe zones. Check the poster-to-first-frame transition and retain provenance marks.
3. Observe viewport proximity. Load metadata for one nearby scene only if bandwidth permits. Limit active decoding to one element. Pause and detach distant sources, release buffers and cancel listeners and animation callbacks on exit.
4. Map clamped native scroll progress to the measured duration minus one frame. Queue only the latest requested timestamp per animation frame, wait for seek completion and handle reverse movement, resize and anchor jumps. Avoid per-frame React state updates.
5. Verify range requests, correct MIME types and cache behavior. Test inline muted media, metadata readiness, backward seeks, orientation changes, low-power modes and failed loads on real iOS Safari and Android Chrome. Measure memory, dropped frames and input latency before enabling additional scenes. Preserve Education as a static section.
