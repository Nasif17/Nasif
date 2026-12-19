# Nasif Rafidi — Portfolio

A responsive, dependency-free personal portfolio built with **HTML, CSS and JavaScript**.

## View or edit

- Open `index.html` in a browser or serve the repository root with a static web server.
- Update the page copy in `index.html` and styles in `styles.css`.
- Edit the credential collection in `script.js`. Thumbnails and originals are in `assets/certificates/`.

## Interactive artwork

The homepage renders three parametric shapes with WebGL 2 in `sculpture.js`. Drag or use the arrow keys to rotate. On touchscreens, start with a horizontal swipe so vertical scrolling stays available. The shape buttons switch between Knot, Bloom and Coil. Select the current shape again or press Home to reset the view. Press Space or use the play/pause button to toggle rotation.

Automatic rotation pauses when the artwork leaves the screen. It starts paused when the browser requests reduced motion. Browsers without WebGL 2 display `assets/knot.webp`.

## Features

- Responsive one-page portfolio with accessible navigation
- Interactive 3D sculpture and layered project illustrations
- Research and project showcase, experience, awards and contact information
- Certificate gallery with live search and category filters
- Detailed credential modal: original document link, issuer, date, recipient, and available ID
- Downloadable research CV
- No frontend framework or external JavaScript packages

## Accuracy notes

The 26 displayed credentials are based on 26 original documents supplied by Nasif, including ICEI 2026 conference participation, IEEE Student Membership for 2026, and research certificates from iCONEECT 2026, IEEE OMLET 2026, IEEE CSDE 2026, IEEE i-COSTE 2026 and IEEE ICCIT 2026. The SHARP presentation and author appreciation certificates have separate entries for Paper 271; ClusterFlow's author appreciation certificate has its own entry for Paper 272. The ICCA 2026 presentation certificate is included once. A document being displayed is **not** a claim that the issuer independently verified it through an online registry.

Items recorded in a CV but lacking an original supporting certificate have not been added to the document-backed gallery. A published research-paper DOI is linked externally.

The site intentionally omits private home address, national-ID information, and personal phone number.

## Optional local certificate asset refresh

The source documents used for this build were downloaded separately from the owner's private collection into the `portfolio_sources/` folder. After restoring those source documents locally, the `build_assets.sh` helper can regenerate web thumbnails and public document copies. The source-document folder is intentionally not included in the Site repository.
