# Nasif Rafidi — Portfolio

The original portfolio opens at `/`. Its **Intelligence Lab** switch assembles NOVA and opens `lab.html#home`. Use **Portfolio** in the Lab to return. Both directions honor reduced motion and support Escape to skip the animation.

## View or edit

Use Node.js 24 and run `npm ci`, then `npm run dev`. The generator creates `lab.html` from `scripts/generate.mjs`. Use the Vite server to preview both pages.

For the GitHub Pages build, run `npm run build`, `npm run check` and `npm run preview -- --host 127.0.0.1 --port 5197`. Open [the local preview](http://127.0.0.1:5197/Nasif/). The workflow publishes `dist/` with both pages and their shared assets.

- The switch animation and responsive controls live in `shift.js` and `shift.css`.
- Edit Lab content in `data/` and the Lab template in `scripts/generate.mjs`. See [Lab content](docs/CONTENT.md) and [testing](docs/TESTING.md).
- Update the page copy in `index.html` and styles in `styles.css`.
- Edit the credential collection in `script.js`. Thumbnails and originals are in `assets/certificates/`.

## Interactive artwork

The homepage renders three parametric shapes with WebGL 2 in `sculpture.js`. Drag or use the arrow keys to rotate. On touchscreens, start with a horizontal swipe so vertical scrolling stays available. The shape buttons switch between Knot, Bloom and Coil. Select the current shape again or press Home to reset the view. Press Space or use the play/pause button to toggle site motion.

Automatic rotation pauses when the artwork leaves the screen. It starts paused when the browser requests reduced motion. Browsers without WebGL 2 display `assets/knot.webp`.

The lower sections use a shared WebGL renderer in `scenes.js` for the project illustrations, research atom, graduation cap, experience icons, trophy and paper plane. It draws models near the viewport. Drag a model sideways or focus it and press the left and right arrow keys to turn it. Double-click or press Home to reset it. The paper plane opens the email link. The static versions are in `assets/models/`. The header motion button controls the entire page. The perspective, lighting, and responsive layout are in `depth.css`.

The certificate gallery accepts swipes, left and right arrow keys, and the previous and next buttons. Home and End jump to the first and last cards. Choose **Show grid** to browse all results at once. Both views use the same search, category filters and original documents.

## Features

- Responsive one-page portfolio with accessible navigation
- Interactive 3D models, scroll effects, and a site-wide motion control
- Research and project showcase, experience, awards and contact information
- Certificate gallery with live search and category filters
- Detailed credential modal: original document link, issuer, date, recipient, and available ID
- Downloadable research CV
- The main page uses vanilla JavaScript. Three.js and other Lab dependencies load on the Lab page.

## Accuracy notes

The 27 displayed credentials are based on 27 original documents supplied by Nasif, including the AIUB Thesis Day Best Poster Award, ICEI 2026 conference participation, IEEE Student Membership for 2026, and research certificates from iCONEECT 2026, IEEE OMLET 2026, IEEE CSDE 2026, IEEE i-COSTE 2026 and IEEE ICCIT 2026. The SHARP presentation and author appreciation certificates have separate entries for Paper 271; ClusterFlow's author appreciation certificate has its own entry for Paper 272. The ICCA 2026 presentation certificate is included once. A document being displayed is **not** a claim that the issuer independently verified it through an online registry.

Items recorded in a CV but lacking an original supporting certificate have not been added to the document-backed gallery. A published research-paper DOI is linked externally.

The site intentionally omits private home address, national-ID information, and personal phone number.

## Optional local certificate asset refresh

The source documents used for this build were downloaded separately from the owner's private collection into the `portfolio_sources/` folder. After restoring those source documents locally, the `build_assets.sh` helper can regenerate web thumbnails and public document copies. The source-document folder is intentionally not included in the Site repository.
