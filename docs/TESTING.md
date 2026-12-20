# Browser validation and performance

Review date in Dhaka — 19 December 2026. These are local preview results. They do not measure the network or caching behavior of the live GitHub Pages site.

## Reproduction

Use `npm run build` followed by `npm run check`. Serve the built site under `/Nasif/` on loopback port 5197 using the README. In a second terminal, run `node scripts/browser.cjs`. The test begins on the main portfolio, checks the header switch, exercises the Lab and returns to the main page with reduced motion enabled. The included test uses a headless Chromium debugging pipe and an isolated temporary browser context. Override `BROWSER` with the installed browser executable and `WIDTH`, `HEIGHT` or `PREVIEW` to change the test. For example, in PowerShell run the following.

```powershell
$env:BROWSER='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$env:WIDTH='393'
$env:HEIGHT='852'
node scripts/browser.cjs
```

The automated suite checks station navigation, free-mode controls and reset, a guided portal, research filters, timeline, the knowledge graph, an article demo, PDF rendering, zoom, next certificate, projects, skills, QA example, museum, certificate filters, the KTX2 globe, NOVA prompts, keyboard search, language and viewing modes, section preservation and empty form validation. It runs with motion reduced for repeatability. Default-motion inspection and timing were conducted separately.

## Results

| Check | Result |
| --- | --- |
| Chrome 159 on Windows, 1220 × 785 | Passed the interaction suite with no captured runtime errors |
| Edge 159 on Windows, emulated 393 × 852 | Passed the interaction suite with no captured runtime errors |
| Content and built paths | Checked 79 local references in production HTML, record IDs, cross-links, model posters and JSON-LD |
| Originals and zoom previews in Chrome | Opened and fetched all 26 original files, rendered each PDF or original image |
| Research reading panels | All 17 mounted their illustrative views. An initial 70 ms timeout missed three lazy loads. The readiness-based rerun passed all 17 |
| Responsive width check | No horizontal page or section overflow at 320, 360, 768, 1024, 1366 and 1920 CSS pixels |
| WebGL disabled | NOVA poster, nine-section navigation and DOI link remained accessible |
| Visual checks | Hero in desktop and phone layouts, research archive, neural matrix, guided lab, original crest in the case and Earth centered on Bangladesh |

No physical iPhone, Android phone or separate low-end machine was tested. Safari, Firefox and assistive technology testing remain outstanding. PDF file support can vary by browser. The original link remains available when a PDF preview cannot render. No email was sent. The contact draft requires a configured mail app. External profile links are subject to access controls. LinkedIn declined automated access, so its destination was retained from the source.

## Local rendering measurements

Hardware reported by WebGL — Intel Iris Xe through ANGLE Direct3D 11. Headless Chrome 159, local production server, motion enabled. The test sampled WebGL clears on the hero canvas over about four seconds after initialization. With one screen pass, this estimates rendered frames, not display presentation latency. The browser callback rate was about 60 Hz.

| View | Scene renders | Sample | Approximate rate | First contentful paint |
| --- | --- | --- | --- | --- |
| 1280 × 800, balanced | 241 | 4.004 s | 60 fps | 1.16 s |
| 393 × 852, DPR 2, lite | 120 | 4.011 s | 30 fps | 1.15 s |

The phone-size sample is a desktop emulation. These short samples do not predict performance across devices or long sessions. No Lighthouse score or physical mobile performance is claimed.

## Optimization decisions

- A semantic HTML page and local fonts provide initial content. The 3D engine is dynamically imported. Globe, exhibit, project models, paper demos and PDF viewer load separately. First-visit progress tracks four setup milestones, not downloaded bytes.
- Vite reports about 27 KB gzip for the main application script, 131 KB gzip for the shared Three.js module and 119 KB gzip for the on-demand PDF module. The PDF worker is separate.
- The 1,461,877-byte Earth source has a 318,584-byte ETC1S KTX2 version with mipmaps. The loader uses the local Basis transcoder, with a JPEG fallback. A smaller WebP covers initial display. Run `node scripts/compress.mjs` only to rebuild this texture from a replacement source.
- The robot and room are procedural meshes. There is no downloaded GLB for a Draco or Meshopt decoder. Rigid pieces are batched, repeated boxes are instanced, and the projection lines are merged. Lite starts with a lower-density neural model. Resolution is capped per preset, and the companion uses a small canvas away from the hero.
- Ultra adds key-light shadows. Balanced targets desktop interaction. Lite caps render frequency and omits airborne dust. Accessible mode uses rendered imagery and HTML. The system reduced-motion preference takes priority. Sound is opt-in.
- Render loops pause when appropriate for hidden tabs, offscreen diagrams, stationary exhibits and reduced motion. The same renderer is reused for NOVA and the lab. Dialog cleanup cancels obsolete document loading and demo animation. Materials, textures and reusable models remain available while the page is open.
