# Phase 6.2 · Scroll motion review

20 December 2026 · feature/cinematic-portfolio · Local production builds

[Before](../artifacts/phase6-2/prod/artifacts/before.mp4) · [After](../artifacts/phase6-2/prod/artifacts/after.mp4) · [Baseline samples](../artifacts/phase6-2/prod/artifacts/before.json) · [Optimized samples](../artifacts/phase6-2/prod/artifacts/after.json) · [FFprobe frame inventory](../artifacts/phase6-2/probe.json)

## Findings and implementation

I inspected the supplied 30.16-second 1376 × 736 Chrome capture at one-second intervals and sampled the opening transition at 100ms intervals. The greeting goes from a resting pose to an extended hand around 4.0–4.3s. Skills passes quickly around 19–20s. The recording shows the symptom, but cannot identify decoder latency by itself.

The baseline already had passive scrolling, IntersectionObserver, one requestAnimationFrame scheduler, a seek-in-progress guard, per-orientation source selection and a two-source cap. The navigation listener tracks the active section. It does not seek. The main issue was mapping each new scroll position directly to a rounded target frame even when a wheel step covered dozens of source frames. The previous cue update could also wait until the incoming target stopped moving.

The existing scheduler now separates the latest target, a fractional cursor and the presented media time. It applies elapsed-time exponential smoothing with a 42–68ms time constant, faster catch-up for large gaps and a 50ms maximum integration step. It settles within half a frame. Initial attachment and jumps over 60% of a clip land directly at the destination to avoid replaying a large backlog. This is intentional and can produce a visible cut on a large jump.

Only a changed frame triggers currentTime. While a seek is pending, incoming positions replace the target. The next seeked event wakes the shared scheduler. There is no idle animation loop, playback timer or scroll interception. Presentation callbacks use mediaTime for the meter and gesture cues, with decoded-frame fallback for first paint, completion and browsers lacking that API. Release cancels pending callbacks, clears progress and detaches the source. The existing poster, timeout, orientation, reduced motion, Quick View and connection policies remain.

GSAP ScrollTrigger was evaluated as an architecture option. Adding a separate scrub timeline would still require the HTML video seek guard and decoded-frame cue synchronization. Reusing the existing scheduler avoids two clocks and a new dependency. No GSAP runtime comparison was performed.

## Chrome profile

Chrome 159.0.8154.112, headless, local production preview. For each of seven scenes at 1280 × 800, CDP issued 18px slow wheel steps, 88px fast steps, reverse steps, 3px high-frequency trackpad-like deltas, reversals and a stop. At 390 × 844 CDP touch gestures moved 192px each way. A 440ms rest followed each sequence. Inputs were automated, including simulated trackpad deltas. No physical trackpad, phone or low-power hardware was measured.

| Measurement | Desktop before → after | Touch before → after |
|---|---:|---:|
| UI RAF callbacks/s | 59.3 → 58.6 | 59.8 → 59.8 |
| P95 UI interval, ms | 16.9 → 16.8 | 16.9 → 16.8 |
| Presented video callbacks | 222 → 576 | 210 → 362 |
| Median interval between video callbacks, ms | 66.6 → 16.7 | 50.0 → 33.3 |
| P95 video interval, ms | 100 → 66.7 | 83.3 → 66.5 |
| P95 absolute jump, source frames | 17 → 5 | 6 → 5 |
| Maximum jump, source frames | 48 → 18 | 6 → 6 |
| Median seek, ms | 7.8 → 8.6 | 7.6 → 7.5 |
| P95 seek, ms | 11.8 → 15.9 | 11.7 → 12.7 |
| Overlapping seeks | 0 → 0 | 0 → 0 |
| Browser-reported dropped frames | 0 → 0 | 0 → 0 |
| Observed main-thread tasks over 50ms | 0 → 0 | 0 → 0 |

The controller produces more intermediate frames at the cost of more decoder work. Source jumps fell most on desktop. Touch gains were smaller. The UI average stayed near 60 Hz without reaching a guaranteed 60 fps. The media remains 24 fps. Presentation callbacks can skip source frames and browser drop counters do not count deliberately skipped seek positions. Measurements use RAF timestamps, requestVideoFrameCallback, currentTime assignment to seeked latency, getVideoPlaybackQuality, PerformanceObserver and CDP Performance metrics. These are single local runs. The scripted stop and direction changes are included in intervals. Counts cover the selected video, not aggregate decoder memory or battery usage.

### Per-scene P95 seek time and frame jumps

| Scene | Desktop ms | Desktop jump | Touch ms | Touch jump |
|---|---:|---:|---:|---:|
| Hero | 11.1 → 15.0 | 45 → 10 | 12.5 → 10.5 | 6 → 6 |
| About | 11.3 → 11.3 | 17 → 5 | 9.9 → 10.5 | 3 → 3 |
| Experience | 12.0 → 20.6 | 12 → 3 | 11.6 → 17.6 | 3 → 2 |
| Projects | 12.0 → 11.6 | 17 → 4 | 10.2 → 12.7 | 3 → 2 |
| Skills | 14.0 → 21.6 | 12 → 3 | 13.8 → 12.9 | 3 → 2 |
| Resume | 12.0 → 14.8 | 12 → 3 | 11.3 → 12.4 | 3 → 2 |
| Contact | 11.5 → 14.7 | 18 → 4 | 11.3 → 13.4 | 3 → 3 |

## Encoding decision

FFprobe inspected each optimized stream and frame sequence. All use H.264, 24/1 fps, 12-frame GOPs with I/P/B pictures and keyframes every 0.5s. A typical GOP is IBBBPBBBPBBP. All desktops are 1280 × 720. Portrait variants are 720 × 1280 except Experience at 1080 × 1920. No delivery file size changed.

| Scene | Frames | Desktop kb/s | Desktop bytes | Portrait kb/s | Portrait bytes |
|---|---:|---:|---:|---:|---:|
| Hero | 192 | 1798 | 1,800,966 | 1866 | 1,868,685 |
| About | 192 | 1675 | 1,678,337 | 1832 | 1,835,192 |
| Experience | 144 | 1446 | 1,086,837 | 3774 | 2,833,194 |
| Projects | 192 | 1708 | 1,711,020 | 1686 | 1,689,507 |
| Skills | 144 | 1653 | 1,242,168 | 1866 | 1,402,046 |
| Resume | 144 | 1507 | 1,132,786 | 1889 | 1,419,215 |
| Contact | 144 | 1831 | 1,375,648 | 2125 | 1,596,613 |

Desktop Skills test, 60 measured nonsequential seeks per encode after six warmups. Same local Chrome session. The two CRF 18 derivatives use x264 veryfast, no B frames, fixed GOP. SSIM compares the derivative to the existing optimized file, not the camera original.

| Encode | Bytes | Median / P95 seek ms | SSIM |
|---|---:|---:|---:|
| Existing GOP 12 | 1,242,168 | 8.9 / 25.7 | Reference |
| GOP 4 | 2,797,176 | 4.7 / 11.9 | 0.996314 |
| All intra | 5,555,540 | 4.9 / 16.6 | 0.994099 |

A further GOP 4 CRF 22 sample reached 1,859,242 bytes and SSIM 0.994780. Seek latency was not profiled for that variant. Even this version adds about 50% to the clip. The all-intra version was larger and slower at P95 than GOP 4. I retained the existing delivery files, totaling 22,672,214 bytes. This preserves network size. It does not guarantee identical HTTP range traffic. All experimental encodes stay outside the final build.

The native path improved the measured cadence without overlapping seeks or observed dropped frames. A decoded image sequence for one 192-frame 1280 × 720 scene would require about 675 MiB for uncompressed RGBA alone if fully resident. No canvas conversion was applied. If physical hardware still stutters, benchmark one scene with a bounded frame cache before considering wider conversion.

## Recordings and verification

Both recordings use the same 1120 × 700 Chrome screencast script, with 22 stepped scroll positions down and back in each scene. Browser timestamps were retained when encoding to 30 fps with no generated motion interpolation. Baseline duration 21.63s, optimized 24.27s. Command and capture overhead varied, so these are not frame-locked or a source of performance numbers. Profiling ran separately without screen capture. The original supplied recording remains untouched. All 14 before/after input trials finished on matching source frames. Smoothing adds a short settling tail after input stops.

The fresh baseline and optimized production builds passed. Final Vite 5.4.4 build transformed 1,776 modules in 5.01s. Application JS increased from 38.39 to 39.19 kB, gzip 12.68 to 12.98 kB. CSS and React chunks were unchanged. All five production verification scripts exited 0.

- cinematic-check.mjs verified 35 combinations at 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844 and 360 × 800. First contentful paints were 236, 232, 176, 164 and 152ms respectively. Observed layout shift was zero, peak attached sources two and no horizontal overflow. The tests cover holds, reverse, intermediate frames, gesture cues, anchors, rapid jumps, responsive source choice, poster on error and no MP4s in reduced motion and Quick View.
- verify.mjs, hero-check.mjs, worlds-check.mjs and screenshots.mjs passed responsive, keyboard, navigation, Hero, content, filter, PDF and capture checks. SHA-256 verified the 14 original masters against Phase 3.1 and all optimized clips against the baseline build. git diff --check passed.
- Changed src/components/cinematic/playback.js and scripts/cinematic-check.mjs. The test waits for interpolation to settle before checking a stationary frame. Added docs/phase-6-2.md. Ignored artifacts/phase6-2/ contains before/after builds, profile.mjs, bench.mjs, record.mjs, summary.cjs, probe.json, local test encodes and prod/ with logs, browser profiles, recordings and raw metrics. Test encodes are excluded from the final build.
- No layout, copy, links, PDF, media assets, dependencies, scroll behavior or provenance marks were changed. Work remains uncommitted on feature/cinematic-portfolio. No push, merge or deployment.

## Review limits

Confirm on real trackpads, Android Chrome and iOS Safari before approval. Check the opening gesture on large wheel detents, rapid reversals on mobile, sustained thermal load and slow network recovery. A 24 fps source cannot supply 60 distinct source frames per second at normal speed. Very large deltas can still jump. No claim of hardware-level 60 fps, battery savings or universally flicker-free playback is made.
