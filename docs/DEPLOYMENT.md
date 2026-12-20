# Deployment

The [Nasif17/Nasif repository](https://github.com/Nasif17/Nasif) publishes to [GitHub Pages](https://nasif17.github.io/Nasif/). The workflow in .github/workflows/static.yml runs on pushes to main and can also be started manually from GitHub Actions.

1. Follow the README to install locked dependencies, build the site, run the checks and review the local preview. Check publication statuses and permissions for any new personal documents.
2. Push the approved changes to main. Keep Pages configured to use GitHub Actions. The workflow checks the build and uploads only the generated dist directory.
3. Verify the published home page, CV, credentials, globe and direct links such as lab.html#paper-cache and lab.html#cert-icca-2026. To retry a failed release, rerun the workflow on the approved revision.
4. To roll back, revert the relevant change in Git and push the reviewed revert to main.

## Hosting elsewhere

`vite.config.js` sets `/Nasif/` for builds and preview. The entry script generates canonical URLs, structured metadata and an XML sitemap from the same public address. Update these values and the portfolio citation base in `src/archive.js` together for a different host. Section and record links use fragments to avoid a server-side routing dependency. Serve PDFs as application/pdf, JavaScript modules as JavaScript, and WebAssembly as application/wasm.
