# All About Project — Gourav Rathi Portfolio

Ye guide existing project ko samajhne aur maintain karne ke liye hai. Isme file locations, unka kaam, rendering flow, content editing, styling, 3D scenes, commands aur troubleshooting explain kiye gaye hain.

**Current state:** Projects section mein normal HTML/CSS interface previews, scroll reveal aur simple hover shadow hai. Project cards mein mouse tilt, parallax ya 3D canvas ab use nahi hota. Hero aur baaki relevant sections mein 3D abhi active hai.

## Contents

1. [Project overview](#1-project-overview)
2. [Setup aur commands](#2-setup-aur-commands)
3. [Folder aur file map](#3-folder-aur-file-map)
4. [Application ka flow](#4-application-ka-flow)
5. [Section location guide](#5-section-location-guide)
6. [Content aur links edit karna](#6-content-aur-links-edit-karna)
7. [Styling aur responsive layout](#7-styling-aur-responsive-layout)
8. [3D architecture aur animations](#8-3d-architecture-aur-animations)
9. [Shared UI components](#9-shared-ui-components)
10. [Assets, resume aur metadata](#10-assets-resume-aur-metadata)
11. [Verification aur browser scripts](#11-verification-aur-browser-scripts)
12. [Build aur deployment](#12-build-aur-deployment)
13. [Troubleshooting](#13-troubleshooting)
14. [Quick change lookup](#14-quick-change-lookup)
15. [Maintenance notes](#15-maintenance-notes)

## 1. Project overview

Ye ek single-page personal portfolio hai. Iska purpose Gourav Rathi ka introduction, skills, experience, projects, education aur contact information dikhana hai.

- Portfolio khud frontend-only application hai; isme backend server, database, login ya admin dashboard nahi hai.
- Project cards ke Live Demo buttons alag hosted applications par le jaate hain. Un applications ka backend is repository ka part nahi hai.
- Navigation same page ke section IDs par scroll karti hai; React Router use nahi hota.
- Content mostly local JavaScript arrays aur JSX mein stored hai; CMS ya API fetch required nahi hai.
- Contact email client open karta hai. Website khud email send nahi karti.
- Resume public PDF asset hai, new tab mein open hota hai.

### Technology aur use karne ka reason

Neeche versions `package.json` ke declared ranges hain. Exact installed/resolved dependency versions `package-lock.json` mein milte hain.

| Technology | Declared version | Kaam / kyon use hoti hai |
| --- | --- | --- |
| React / React DOM | `^18.3.1` | Reusable components, state aur DOM rendering |
| Vite | `^5.4.4` | Local dev server, hot reload aur production bundling |
| `@vitejs/plugin-react` | `^4.3.1` | Vite mein React JSX aur Fast Refresh integration |
| Three.js | `^0.170.0` | WebGL geometry, materials, textures, cameras aur lights |
| React Three Fiber | `^8.18.0` | React components se Three.js scenes define karna |
| Drei | `^9.122.0` | RoundedBox, ContactShadows, texture/camera helpers |
| Framer Motion | `^11.18.2` | Scroll reveals, animated mobile menu aur scroll progress |
| Lucide React | `^1.16.0` | Interface icons |
| Plain CSS | — | Responsive layouts, typography, colors aur hover styles |

`package.json` mein Rollup `4.21.3` override bhi hai. Dependency updates ke waqt is override aur lockfile ko saath review karein. Tailwind, TypeScript, Redux aur component UI framework is project mein use nahi hote.

## 2. Setup aur commands

Project root: `D:\MyNewProtfollio`. Commands isi folder se run karein. Existing browser verification scripts ke liye Node.js 22 environment use hua hai; ye scripts built-in `fetch` aur `WebSocket` par depend karte hain.

```powershell
cd D:\MyNewProtfollio
npm install
npm run dev
```

Terminal mein jo Local URL aaye wahi open karein. Default Vite port usually 5173 hota hai; busy hone par next port choose ho sakta hai.

| Command | Result |
| --- | --- |
| `npm install` | Dependencies install karta hai |
| `npm ci` | Existing lockfile ke exact dependency tree ka clean install |
| `npm run dev` | Development server aur hot reload |
| `npm run dev -- --port 5174 --strictPort` | Browser scripts ke expected port par server; busy ho to fail |
| `npm run build` | Optimized files `dist/` mein banata hai |
| `npm run preview` | Built `dist/` ko locally inspect karta hai; build pehle run karein |
| `npm run check:browser` | Existing CDP browser ke through `scripts/verify.mjs` run karta hai |

Dev server stop karne ke liye us terminal mein `Ctrl + C` press karein. HTML ko directly double-click karke `file://` se run na karein; Vite server use karein.

## 3. Folder aur file map

### Root-level files/folders

| Path | Kaam |
| --- | --- |
| [`index.html`](../index.html) | HTML entry, `#root`, title, favicon, SEO/Open Graph metadata aur module script |
| [`package.json`](../package.json) | Scripts, dependencies, project metadata aur Rollup override |
| [`package-lock.json`](../package-lock.json) | Dependency tree lock karta hai; reproducible installation ke liye |
| [`vite.config.js`](../vite.config.js) | React plugin, dependency scan entry, watcher exclusions aur build chunks |
| [`.gitignore`](../.gitignore) | Generated files, dependencies, cache aur artifacts ko Git se exclude karta hai |
| [`README.md`](../README.md) | Short getting-started guide; detailed current behavior ke liye ye document dekhein |
| `src/` | Application source code |
| `public/` | Direct URL se served static assets |
| `docs/` | Architecture/design notes aur ye guide |
| `scripts/` | Browser verification aur screenshot utilities |
| `node_modules/` | Installed dependencies; manually edit na karein |
| `dist/` | Build output; source changes yahan na karein, rebuild se overwrite hota hai |
| `artifacts/` | Local screenshots, verification JSON aur dedicated browser profiles; ignored |
| `.npm-cache/` | Local npm cache; app source nahi hai |

### App aur active UI files

| File | Kaam aur use |
| --- | --- |
| [`src/main.jsx`](../src/main.jsx) | React `createRoot`, StrictMode, App mount aur global CSS imports |
| [`src/App.jsx`](../src/App.jsx) | Entire page composition/order, Navbar, Footer, skip link aur reduced-motion config |
| [`src/data.js`](../src/data.js) | Navigation names, skills, experience, projects aur education data |
| [`src/styles.css`](../src/styles.css) | Base site styles, original layouts aur accumulated responsive/style fixes |
| [`src/polish.css`](../src/polish.css) | Final visual overrides: warm-white theme, cards, spacing, grids aur latest flat project behavior |
| [`Navbar.jsx`](../src/components/Navbar.jsx) | `Brand`, desktop navigation, active section tracking, mobile menu, Let's talk link |
| [`Hero.jsx`](../src/components/Hero.jsx) | Hero text, buttons, tech badges, lazy scene host, pointer/scroll input aur fallback |
| [`Sections.jsx`](../src/components/Sections.jsx) | About, Skills, Experience, Education, Contact wrapper, Footer aur `Visual` wrapper; Hero re-export |
| [`Projects.jsx`](../src/components/Projects.jsx) | Project layout, `ProjectCard`, `Mockup`, badges, links aur expandable Details |
| [`UI.jsx`](../src/components/UI.jsx) | Shared `Reveal`, `Heading`, `Button`, `TechMark`, retained `Tilt` helper |

### Hero 3D files

| File | Kaam |
| --- | --- |
| [`hero/HeroScene.jsx`](../src/components/hero/HeroScene.jsx) | Canvas, camera, lights, photo plane, chair, ring, shadows aur parallax/scroll animation |
| [`hero/DeveloperDesk.jsx`](../src/components/hero/DeveloperDesk.jsx) | Desk, laptop, keyboard, generated code screen, coffee, notebook, pen, plant aur labeled books |
| [`hero/hero.css`](../src/components/hero/hero.css) | Hero-specific layout, canvas sizes, placeholders aur mobile arrangement |
| [`hero/FloatingTech.jsx`](../src/components/hero/FloatingTech.jsx) | Earlier floating technology cubes implementation; **current Hero mein render nahi hota** |

### Shared section 3D files

| File | Kaam |
| --- | --- |
| [`worlds/SceneView.jsx`](../src/components/worlds/SceneView.jsx) | Lazy scene wrapper, visibility detection, pointer/scroll tracking, responsive/reduced-motion state, labels aur node controls |
| [`worlds/SceneCanvas.jsx`](../src/components/worlds/SceneCanvas.jsx) | Canvas configuration, camera fitting, lights aur `kind` ke basis par scene selection |
| [`worlds/Networks.jsx`](../src/components/worlds/Networks.jsx) | About ka `CodeUniverse` aur Skills ka `TechnologyNetwork` |
| [`worlds/Journey.jsx`](../src/components/worlds/Journey.jsx) | Experience `CareerPath`, Education `KnowledgeStack`, Contact `TerminalWorld` |
| [`worlds/Primitives.jsx`](../src/components/worlds/Primitives.jsx) | Reusable 3D blocks, balls, text panels, cables, travelling packets aur lift helpers |
| [`worlds/ContactTerminal.jsx`](../src/components/worlds/ContactTerminal.jsx) | Actual Contact UI, typing transcript, email feedback, phone/location aur resume button |
| [`worlds/worlds.css`](../src/components/worlds/worlds.css) | Scene dimensions, controls, selected states, terminal feedback aur scene-related responsive styles |
| [`worlds/ProjectWorlds.jsx`](../src/components/worlds/ProjectWorlds.jsx) | Retained travel/music/careers/shop/services/tickets 3D scene definitions; **current Projects UI use nahi karti** |

`ProjectWorlds.jsx` abhi `SceneCanvas.jsx` se imported hai, isliye ye code retained renderer dependency hai. Page mein project scenes mounted nahi hain. Delete karna ho to pehle renderer imports aur branches bhi update karne honge.

### Earlier implementations: current page se connected nahi

| File | Pehle ka purpose | Ab kis file ko edit karein |
| --- | --- | --- |
| [`Scene.jsx`](../src/components/Scene.jsx) | Earlier generic workspace/academic scene host | `hero/HeroScene.jsx` ya `worlds/SceneCanvas.jsx` |
| [`Avatar.jsx`](../src/components/Avatar.jsx) | Procedural cartoon avatar | Current photo layer `hero/HeroScene.jsx` mein hai |
| [`Surface.jsx`](../src/components/Surface.jsx) | Old scene/avatar ke generated screen/logo textures | Current `worlds/Primitives.jsx` aur `hero/DeveloperDesk.jsx` |
| [`Portrait.jsx`](../src/components/Portrait.jsx) | Earlier tilting portrait image card | `Hero.jsx` aur `hero/HeroScene.jsx` |

In files ka hona ye imply nahi karta ki website unhe render karti hai. Current import chain `main.jsx → App.jsx` se trace karein. `Tilt` helper bhi retained hai, lekin current project cards use nahi karte.

### Documentation files

- [`hero-redesign.md`](hero-redesign.md): earlier hero implementation aur portrait asset notes.
- [`section-worlds.md`](section-worlds.md): earlier section scenes implementation notes.
- **Ye file:** current architecture aur maintenance guide. Older notes mein Projects ke 3D scenes/tilt ka description historical hai; latest Projects normal previews use karte hain.

## 4. Application ka flow

```text
index.html
  └─ src/main.jsx
      ├─ styles.css
      ├─ polish.css (final global overrides)
      └─ App.jsx
          ├─ Navbar
          ├─ main#main
          │   ├─ Hero                 #home
          │   ├─ About                #about
          │   ├─ Skills               #skills
          │   ├─ Experience           #experience
          │   ├─ Projects             #projects
          │   ├─ Education            #education
          │   └─ Contact              #contact
          └─ Footer
```

Browser HTML load karta hai, `main.jsx` React mount karta hai, aur `App.jsx` sections render karta hai. `Sections.jsx` se Hero import dikh sakta hai, lekin actual Hero implementation alag `Hero.jsx` file mein hai.

State local React hooks se manage hoti hai: mobile menu open/closed, selected skill, active experience, selected degree, project details expanded, terminal typing progress. Global state library nahi hai.

## 5. Section location guide

| Visible area / anchor | Text/layout file | 3D / behavior file | Main CSS |
| --- | --- | --- | --- |
| Navbar | `Navbar.jsx` | IntersectionObserver aur menu state isi file mein | `styles.css`, `polish.css` |
| Hero / `#home` | `Hero.jsx` | `hero/HeroScene.jsx`, `hero/DeveloperDesk.jsx` | `hero/hero.css`, globals |
| About / `#about` | `Sections.jsx` → `About` | `Networks.jsx` → `CodeUniverse` | globals, `worlds.css` |
| Skills / `#skills` | `Sections.jsx` → `Skills`; data in `data.js` | `Networks.jsx` → `TechnologyNetwork` | globals, `worlds.css` |
| Experience / `#experience` | `Sections.jsx` → `Experience`; data in `data.js` | `Journey.jsx` → `CareerPath` | globals, `worlds.css` |
| Projects / `#projects` | `Projects.jsx`; data in `data.js` | Normal `Mockup` previews, Details local state | globals; final overrides in `polish.css` |
| Education / `#education` | `Sections.jsx` → `Education`; data in `data.js` | `Journey.jsx` → `KnowledgeStack` | globals, `worlds.css` |
| Contact / `#contact` | `worlds/ContactTerminal.jsx` | Same file handles typing; `Journey.jsx` renders terminal | globals, `worlds.css` |
| Footer | `Sections.jsx` → `Footer` | Brand from `Navbar.jsx`, nav data from `data.js` | `.site-footer` rules in globals |

### Section behavior

- **Navbar:** active section observe hota hai; mobile menu link click/Escape par close hota hai. Let's talk `#contact` par scroll karta hai.
- **Hero:** View My Work → `#projects`; Let's Connect → `#contact`; View Resume → PDF. Real photo transparent plane par show hoti hai, face ka full 3D model nahi hai.
- **About:** content ke saath connected architecture aur three specialty cards. Technology hover/focus par role tooltip/status show hota hai.
- **Skills:** six category cards hover, focus ya click par selected graph update karti hain; selection `aria-pressed` se expose hoti hai.
- **Experience:** scroll progress aur card focus/hover/click se active company update hoti hai. Timeline mein company/year labels `Journey.jsx` mein separately defined hain.
- **Projects:** first project large featured card, next two medium cards, remaining projects smaller grid mein. Details button tech list/features expand karta hai. Fixed preview height details ke saath stretch nahi hoti.
- **Education:** card selection se BCA/MCA book emphasis update hota hai.
- **Contact:** visible hone par terminal typing start hoti hai. Email click pe brief opening feedback ke baad `mailto:` open hota hai; reduced-motion mein delay zero hai.
- **Footer:** identity, section links, email, location, View Resume aur Back to top.

## 6. Content aur links edit karna

### `src/data.js` collections

| Export | Fields / use |
| --- | --- |
| `navigation` | Display labels; lowercase label se anchor ID banta hai |
| `skills` | `title`, `icon`, `items`; cards aur selected skills network |
| `experience` | `company`, `role`, `date`, `items`; experience cards |
| `projects` | `name`, `type`, optional `description`, `tech`, `features`, optional `url`, `github`, `kind` |
| `education` | `title`, `degree`, `school`, `date`; degree cards |

### GitHub repository add karna

`data.js` mein relevant project ka `github: ''` replace karein:

```js
github: 'https://github.com/YOUR_USERNAME/YOUR_REPOSITORY',
```

Ye sirf format example hai; apna actual repository URL paste karein. Empty URL par GitHub button disabled rehta hai. Valid non-empty URL par new tab mein repository open hoti hai.

### Live Demo edit karna

Project ka `url` actual live URL se set karein. Missing `url` par Live Demo button render nahi hota. Current Ticket Tracker entry mein live URL provided nahi hai; Details mein ye clearly bataya jata hai.

### Naya project add karna

Existing project object ko reference banakar `projects` array mein object add karein. `tech` aur `features` arrays dein; UI in par `.map()`/`.slice()` chalati hai.

- Array order layout decide karta hai: index 0 featured; 1–2 medium; index 3 onwards small.
- Preview `kind` values: `travel`, `music`, `careers`, `shop`, `code`, `tickets`, `spotify`.
- Unknown `kind` generic interface preview par fall through karta hai.
- Featured visible badges currently `Projects.jsx` mein hardcoded short list hain. First project replace karne par is list ko bhi update karein; expanded Details `project.tech` se aata hai.
- Featured card pe pehle six features show hote hain; Details mein full feature list.
- Preview actual project screenshot nahi hai: `Mockup` HTML/CSS illustrative interface banata hai aur `INTERFACE CONCEPT` label dikhata hai.

### Experience ya education update karna

Cards ka content `data.js` mein update karein. 3D labels independently `Journey.jsx` mein hain, isliye company/year/degree change karte waqt wahan bhi sync karein. Existing Experience selection logic two roles ke liye designed hai; third role add karne par scroll mapping aur `CareerPath` nodes expand karein. Education scene BCA/MCA ke liye explicitly built hai.

### Contact aur identity update karna

Personal information ek single config file mein centralized nahi hai. In locations ko check karein:

| Information | Locations |
| --- | --- |
| Name/role/hero introduction | `Hero.jsx` |
| Brand name | `Navbar.jsx` → `Brand` |
| About paragraphs/specialties | `Sections.jsx` → `About` |
| Email, telephone, city, terminal transcript | `worlds/ContactTerminal.jsx` |
| Footer email, city, role, copyright year | `Sections.jsx` → `Footer` |
| Laptop display name/code labels | `hero/DeveloperDesk.jsx` → `CodeDisplay` |
| Terminal title | `worlds/Journey.jsx` → `TerminalWorld` |
| SEO title/description | `index.html` |

Email change karte waqt visible text, `href`, delayed mail action aur footer sab update karein. Phone ke display text aur `tel:` value dono check karein. Footer year currently literal value hai, automatic current year calculation nahi.

## 7. Styling aur responsive layout

### CSS layers ko kaise samjhein

1. `hero/hero.css` aur `worlds/worlds.css` component-specific rules dete hain.
2. `src/styles.css` base design aur earlier overrides rakhta hai.
3. `src/polish.css` `main.jsx` mein styles ke baad imported hai aur final polish layer hai.

Same specificity par later rule win karti hai. Lekin `#projects ...`, media queries aur `!important` higher priority de sakte hain. Sirf import order dekhkar assume na karein; browser DevTools Computed Styles mein winning rule inspect karein.

Current colors: warm white `#F7F7F5`, coral `#E63946`, dark navy text. DM Sans/Manrope font families CSS mein use hoti hain; Google Fonts unavailable ho to sans-serif fallback hai. `polish.css` variables sab historical literal colors ko automatically replace nahi karti; global recolor karte waqt CSS search zaroor karein.

### Important selectors

| Selector | Controls |
| --- | --- |
| `.container`, `.section` | Shared content width aur section spacing |
| `.section-heading`, `.eyebrow` | Titles, labels aur descriptions |
| `.hero.hero-world`, `.hero-grid`, `.world-canvas` | Hero arrangement aur scene size |
| `.about-grid`, `.about-specialties` | About columns aur specialty cards |
| `.skills-layout`, `.skills-grid`, `.skill-control` | Skills cards aur selected state |
| `.timeline`, `.experience-card` | Experience cards aur chronology |
| `.featured-projects`, `.other-projects` | Main aur smaller project grids |
| `#projects .mockup`, `.browser` | Flat project preview dimensions |
| `.project-actions`, `.project-details` | Project controls aur expanded information |
| `.education-layout`, `.education-card` | Education layout |
| `.contact-grid`, `.contact-actions` | Contact layout aur buttons |
| `.site-footer`, `.footer-main`, `.footer-bottom` | Footer sections |
| `.world-stage` | Section scene canvas container height |

Responsive rules mein 1100px, 1000px, 800px, 600px aur related existing breakpoints milenge. 3D compact mode 600px se neeche activate hota hai. Mobile par hero text pehle, scene baad mein aati hai; project cards stack hote hain.

**Project stretching avoid karne ke rules:** preview ki height content se independent rakhein, `align-self:start` preserve karein, browser mockup par perspective/scale reintroduce na karein, aur grid columns mein `minmax(0,1fr)`/children mein `min-width:0` preserve karein. Details expand hone se sirf content area grow hona chahiye. Real screenshots add karte waqt aspect ratio aur `object-fit:contain` use karein agar full image dikhani hai; `cover` crop karega.

## 8. 3D architecture aur animations

### Hero pipeline

```text
Hero.jsx (pointer, scroll, reduced-motion, visibility)
  → lazy HeroScene.jsx
    → Canvas + PerspectiveCamera + lights
    → photo plane + chair + background ring
    → DeveloperDesk (laptop, desk, props)
    → ContactShadows
```

Photo `/gourav-cutout.png` se texture ban kar plane par render hoti hai. Camera, photo, desk aur laptop ko alag amounts se move karne par 2.5D depth feel aati hai. `useFrame` per-frame animation chalata hai; `MathUtils.lerp` motion ko smooth karta hai. Sine waves subtle breathing/floating effects deti hain. Headphones photo ka part hain.

### Other sections pipeline

```text
Sections.jsx / ContactTerminal.jsx
  → SceneView kind="about | skills | experience | education | contact"
    → lazy SceneCanvas.jsx
      → Networks.jsx / Journey.jsx
        → Primitives.jsx
```

`SceneView` `selected`, `text`, pointer aur scroll progress renderer tak pass karta hai. `SceneCanvas` aspect ratio ke hisaab se camera fit karta hai aur `kind` se correct component choose karta hai.

### Primitive helpers

| Helper | Purpose |
| --- | --- |
| `Block` | Rounded 3D box with standard material |
| `Ball` | Sphere/node, optional emissive glow |
| `Panel` | Canvas-generated text texture on a plane |
| `Cable` | Curved tube connecting points |
| `Packet` | Connection path par travelling small sphere |
| `Lift` | Gentle vertical floating movement |
| `NodeLift` | Hover/selection par node depth aur scale interpolation |

Hero desk ka own `Block` helper bhi hai. Dono helpers ki signatures same nahi hain: `Primitives.Block` children accept karta hai; desk helper mesh directly return karta hai. Import location dhyan se choose karein.

### Performance aur accessibility behavior

- Hero scene lazy-loaded hai; section renderer bhi lazy-loaded hai.
- Shared section canvases viewport ke paas mount aur door hone par unmount hote hain.
- Hidden tab/inactive state aur reduced-motion mein continuous render ke badle demand rendering use hoti hai.
- Hero DPR desktop par maximum 1.5; shared worlds par maximum 1.35; mobile par 1.
- Mobile par geometry counts/scene complexity reduce ki gayi hai.
- Most models procedural geometry hain; external GLB/GLTF models required nahi hain.
- Generated label textures ke liye separate downloaded 3D font required nahi hai.
- Hero failure boundary photo fallback dikhata hai; shared scene boundary descriptive text fallback dikhati hai.
- Reduced-motion media preference movement reduce/disable karti hai; keyboard focus styles aur skip link available hain.
- Canvas illustration ka accessible label DOM wrapper par hai. About node buttons aur Skills cards DOM controls hain; canvas text ko sole source of essential information nahi banaya gaya.

Performance hardware-dependent hai; fixed FPS guarantee nahi hai. Active animations, high DPR aur multiple canvases GPU cost badhate hain.

## 9. Shared UI components

`src/components/UI.jsx`:

- **Reveal:** section/card in view aane par short opacity/position/depth entrance. Viewport setting `once:true` hai. Ye project cards ka normal scroll reveal bhi provide karta hai.
- **Heading:** consistent eyebrow label, title aur optional description.
- **Button:** anchor styled as button; `secondary` appearance change karta hai; `external` new tab aur safe `rel` attributes set karta hai.
- **TechMark:** small technology glyph aur corresponding CSS class.
- **Tilt:** pointer-based rotation helper retained hai, lekin current Projects section isse use nahi karti. Stretch/tilt wapas nahi chahiye to project wrapper mein reintroduce na karein.

## 10. Assets, resume aur metadata

| Asset | Current role |
| --- | --- |
| [`public/gourav-cutout.png`](../public/gourav-cutout.png) | Active transparent hero portrait, loading placeholder aur failure fallback |
| [`public/gourav-portrait.jpeg`](../public/gourav-portrait.jpeg) | Original portrait retained; earlier `Portrait.jsx` uses it |
| [`public/resume/GouravRathi.pdf`](../public/resume/GouravRathi.pdf) | Real resume, served as `/resume/GouravRathi.pdf` |
| [`public/favicon.svg`](../public/favicon.svg) | Browser tab icon |

Public asset reference mein `public` prefix nahi aata: correct URL `/resume/GouravRathi.pdf`, not `/public/resume/GouravRathi.pdf`.

Resume replace karna ho to same filename/path par updated PDF rakhein. Filename change ho to Hero, ContactTerminal aur Footer ke hrefs update karein. Hero portrait replace karte waqt transparent background aur visual proportions preserve karein, warna plane dimensions/camera composition adjust karni padegi.

Browser title, description, theme color aur Open Graph text `index.html` mein hain. Current HTML mein explicit Open Graph image/canonical URL configured nahi hai. Production URL finalize hone par actual values se add kiya ja sakta hai.

## 11. Verification aur browser scripts

| Script | Kya check/capture karta hai |
| --- | --- |
| [`scripts/verify.mjs`](../scripts/verify.mjs) | Hero readiness, responsive widths, horizontal overflow, mobile menu, Details, anchors, external links, reduced motion, console errors |
| [`scripts/hero-check.mjs`](../scripts/hero-check.mjs) | Automatic motion, pointer response, reduced-motion image stability, mobile scene order aur touch interaction |
| [`scripts/worlds-check.mjs`](../scripts/worlds-check.mjs) | Active About/Skills/Experience/Education/Contact scenes, skill categories, keyboard linkage, responsive checks, animation aur email feedback |
| [`scripts/screenshots.mjs`](../scripts/screenshots.mjs) | Existing page par sections scroll karke desktop screenshots save karta hai |

Scripts Playwright use nahi karte. Ye Chromium DevTools Protocol (CDP), Node `fetch` aur `WebSocket` se browser control karte hain.

### Prerequisites aur running order

1. Vite ko **5174** par run karein: `npm run dev -- --port 5174 --strictPort`.
2. Dedicated debugging browser **9222** par launch karein.
3. `artifacts` directory available honi chahiye.
4. `verify.mjs` pehle run karein; baaki scripts existing 5174 tab look up karti hain.
5. Scripts sequentially run karein; same tab ko parallel scripts control karengi to interference ho sakta hai.

Windows PowerShell example, project root se:

```powershell
New-Item -ItemType Directory -Force -Path .\artifacts | Out-Null
Start-Process 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' -WindowStyle Hidden -ArgumentList '--headless=new','--remote-debugging-port=9222','--user-data-dir=D:\MyNewProtfollio\artifacts\edge-doc-check','--no-first-run','about:blank'
npm run check:browser
node scripts/hero-check.mjs
node scripts/worlds-check.mjs
node scripts/screenshots.mjs
```

Machine par Edge path/project path alag ho to adjust karein. Vite server doosre terminal mein running rehna chahiye. Ye dedicated test profile hai, personal browser profile nahi.

Reports/screenshots `artifacts/` mein aate hain, including `verification.json`, `hero-interaction-check.json`, `worlds-verification.json`. Worlds script email action ko intercept karta hai, isliye test actual email app launch/send nahi karta.

Ye browser smoke/interaction checks hain; remote Live Demo sites ki availability, exhaustive accessibility audit ya real-device FPS benchmark verify nahi karte. `package.json` mein separate lint/unit-test script currently configured nahi hai.

### Manual check after UI changes

- Desktop, tablet aur narrow mobile par section layout dekhein.
- Project Details expand karke preview height stable hone ko confirm karein.
- Navbar, mobile menu, resume, Live Demo aur provided GitHub links check karein.
- Tab key se interactive controls aur focus visibility check karein.
- Reduced-motion enabled state mein animation check karein.
- Browser console aur network requests inspect karein.

## 12. Build aur deployment

```powershell
npm run build
npm run preview
```

Static hosting configuration:

| Setting | Value |
| --- | --- |
| Install | `npm ci` with committed lockfile |
| Build command | `npm run build` |
| Publish/output directory | `dist` |
| Backend service | Required nahi |
| Environment variables | Current app ke liye required nahi |

`vite.config.js` React aur Three.js ke manual chunks define karta hai. Three.js bundle size ke liye Vite warning aa sakti hai; warning ko build failure se distinguish karein, exit code/error dekhein.

Current asset URLs domain-root-relative hain. Root-domain hosting simplest hai. Subdirectory hosting, jaise `/portfolio/`, ke liye sirf Vite `base` change karna sufficient assume na karein: hardcoded photo, favicon aur resume URLs ko bhi base-aware banana padega.

## 13. Troubleshooting

| Problem | Likely reason / action |
| --- | --- |
| Change browser mein nahi dikha | Terminal ka current URL check karein; correct source file edit karein; hard refresh `Ctrl + Shift + R` |
| Port 5174 busy | Existing dev server use karein ya stop karke relaunch; verification scripts 5174 expect karti hain |
| `ECONNREFUSED 127.0.0.1:9222` | Debug browser running nahi; CDP prerequisites follow karein |
| Script ko 5174 page nahi milta | `verify.mjs` pehle run karein aur matching dev server confirm karein |
| Resume 404 | Public file path/name aur `/resume/GouravRathi.pdf` href verify karein |
| GitHub disabled | Project ka `github` field empty hai; real repository URL set karein |
| Ticket Tracker Live Demo missing | `data.js` mein uska `url` missing hai |
| Contact click se kuch visible nahi | Device par default email handler configured hai ya nahi check karein; site `mailto:` use karti hai |
| CSS change apply nahi ho rahi | `polish.css`, selector specificity, media query aur `!important` check karein |
| Project preview stretch ho raha | Fixed height/start alignment restore karein; perspective/scale wrapper remove karein |
| Original portrait edit se hero change nahi hota | Active asset `gourav-cutout.png` hai, original JPEG nahi |
| 3D missing/slow | WebGL support, GPU limits, console, asset requests aur reduced-motion state inspect karein |
| Edge Wallet JSON import resolution error | Browser profile files dependency scan mein aa rahe hain; Vite scan exclusions preserve karein |

### Edge Wallet import error ki existing fix

`vite.config.js` mein:

```js
optimizeDeps: { entries: ['index.html'] },
server: {
  watch: { ignored: ['**/artifacts/**', '**/.npm-cache/**'] }
},
```

`entries` app dependency scan ko real HTML entry tak restrict karta hai. Watcher ignores generated/browser-profile folders ko watch se bahar rakhte hain. Browser wallet files ke missing JSON ko manually copy/fix karne ki zarurat nahi; woh portfolio source nahi hain. Config change ke baad dev server restart karein.

## 14. Quick change lookup

| Mujhe kya change karna hai? | Kahan edit karun? |
| --- | --- |
| Page section order | `src/App.jsx` |
| Hero name, role, description | `src/components/Hero.jsx` |
| Hero camera, photo position, motion speed | `src/components/hero/HeroScene.jsx` |
| Desk, laptop, mug, books | `src/components/hero/DeveloperDesk.jsx` |
| Header brand/menu/Let's talk | `src/components/Navbar.jsx` |
| About text | `src/components/Sections.jsx` → `About` |
| Skills/experience/projects/education entries | `src/data.js` |
| About 3D nodes and roles | `worlds/Networks.jsx`; keyboard role text also `worlds/SceneView.jsx` |
| Skills network appearance | `worlds/Networks.jsx` |
| Experience 3D labels/path | `worlds/Journey.jsx` → `CareerPath` |
| Project normal preview design | `src/components/Projects.jsx` → `Mockup` |
| Project links/details/buttons | `data.js` + `Projects.jsx` → `ProjectCard` |
| Project stretch/hover styles | `styles.css` + final `polish.css` project selectors |
| Education books/cap | `worlds/Journey.jsx` → `KnowledgeStack` |
| Contact email/phone/terminal messages | `worlds/ContactTerminal.jsx` |
| Footer content | `Sections.jsx` → `Footer` |
| Resume PDF | `public/resume/GouravRathi.pdf` |
| Overall typography/cards/spacing | `src/polish.css`, with base rules in `src/styles.css` |
| Scene size/mobile 3D layout | `worlds/worlds.css` and final `polish.css` overrides |
| Browser title/SEO | `index.html` |
| Dev/build configuration | `vite.config.js`, `package.json` |

## 15. Maintenance notes

- Content change ke liye pehle `data.js` check karein, phir section JSX. Scene labels kuch jagah independent hain; sync karna zaroori hai.
- Existing personal info, project URLs aur resume ko sample placeholders se replace na karein.
- `Projects.jsx` ko normal preview mode mein rakhein jab tak explicitly 3D project scenes ki requirement na aaye.
- New CSS rule add karne se pehle same selector existing files mein search karein; duplicate overrides debugging difficult bana sakte hain.
- Several JSX files compact/minified-looking formatting mein hain. Editor format command readability improve kar sakti hai; unrelated logic changes mix na karein.
- Generated `dist/`, `artifacts/`, `.npm-cache/` aur `node_modules/` ko source ki tarah maintain na karein.
- Runtime/build changes ke baad appropriate build/browser checks run karein. Documentation-only edit ke liye production build necessary nahi hai.
- Architecture/content locations change hon to is guide ko bhi update karein, especially active versus retained legacy components.
