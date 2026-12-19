# NASIF — The Intelligence Lab

An interactive portfolio for Md. Nasif Rafidi. [Open the live portfolio](https://nasif17.github.io/Nasif/). Pushes to 'main' build the site and deploy the generated files under '/Nasif/'.

## Run locally

Use Node.js 24 with npm. From the extracted folder, run the following commands. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use an HTTP server because module imports, the PDF worker and WebGL textures require one. The starting HTML is generated. Edit `data/` or `scripts/generate.mjs`, then restart the dev server or run `npm run generate` after content edits.

## Review the production version

```sh
npm run build
npm run check
npm run preview -- --host 127.0.0.1 --port 5197 --strictPort
```

Visit [the production preview](http://127.0.0.1:5197/Nasif/). A server already listening on that port can serve the new build after a refresh. Open another terminal to run `node scripts/browser.cjs` against it. This test expects Chrome on Windows by default. See [testing and performance](docs/TESTING.md) for overrides.

## Visitor guide

- Use the header, menu or Ctrl/Cmd+K to reach any section. The search index includes credentials, roles, projects, and research. Use the Publications shortcut to restrict the archive to published work.
- Open display settings to choose Experience or Recruiter, adjust graphics, or change language, motion and color theme. Preferences persist locally. Sound starts off. Use the speaker in the header or lab to enable it. In Display and sound, adjust the volume or disable hover effects and the ambient hum separately. The mix is saved on this device.
- Enter the lab for a guided tour. Swipe, scroll or press the arrow keys to focus a station. Select its name or the exhibit to open the corresponding section. In free mode, drag to look around and use WASD or touch arrows to walk. Reset restores the first station. Escape leaves the lab.
- Open a paper to see the research note, related evidence, citation download and a labeled illustrative model. Use the graph to explore connections to the other work.
- Select an award to change the museum display. Drag the frame or use the rotate button. The magnifier opens the authentic document or the supporting CV record.
- Inside the credential viewer use left and right arrows, plus and minus, and Escape. Each document has a direct download. The PDF preview loads locally.
- Ask NOVA searches a curated local index and returns prepared answers. It does not contact an external AI service. The contact form prepares a draft for the visitor to send from an email app. It does not collect, store or deliver messages.

## Source map

| Location | Purpose |
| --- | --- |
| `data/` | Structured portfolio records, including publications and evidence |
| `public/assets/` | Original CV and credentials, photographs, compressed textures, fallback renders |
| `scripts/generate.mjs` | Semantic HTML, metadata, structured data, sitemap and robots |
| `src/app.js` | Routing, viewing preferences, station navigation and dialogs |
| `src/audio.js`, `src/sound.js` | Locally synthesized Web Audio cues, event handling and mixer controls |
| `src/environment.js`, `room.js`, `parts.js`, `nova.js`, `brain.js` | Three.js laboratory, original articulated robot and procedural geometry |
| `src/graph.js`, `globe.js`, `museum.js`, `demo.js`, `models.js` | Interactive exhibits and models |
| `src/archive.js`, `viewer.js`, `library.js` | Filters, citations, original documents, search and NOVA |
| `src/lab.css` | Layout, typography, accessibility and animation |
| `docs/` | [Content guide](docs/CONTENT.md), [deployment](docs/DEPLOYMENT.md), [validation](docs/TESTING.md) and [credits](docs/CREDITS.md) |

The website uses static HTML, CSS and JavaScript built by Vite. Three.js and PDF.js load when needed. No database, API key or account is required. Keep credentials, names, photos and third-party material under their respective owners’ terms.
