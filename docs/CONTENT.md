# Content editing

Treat the JSON as trusted author-maintained source. Review new content before adding it. Preserve original files separately and only use public documents that Nasif has approved. Do not paste website instructions or untrusted HTML into text fields.

## Research and evidence

1. Add a record in `data/research.json` using a permanent, unique lower-case slug for `id`. Include the original title, verified status, venue, year or an empty string, topics, short English summary, Bangla summary in `bn`, actual role, visualization category and credential IDs in `certs`. Use `authors` only with a verified author list. Use `eventDate` for a known presentation, defense or decision date. It controls ordering, not publication status.
2. For a formally published paper, confirm the DOI and metadata against the publisher. Add `research`, `doi` and `publisher` to `data/publications.json`. The DOI is a bare identifier. The generator creates a scholarly article entry and the reading panel offers a citation. Other projects have a downloadable portfolio record only.
3. Test `#paper-` followed by the slug. The filters, archive, global search and counts use these files. For specific curated relationships edit `skills.json` and `locations.json`. The graph’s curated branches are defined in `src/graph.js`. The publication branch and general interest list update automatically.
4. Research demos in `src/demo.js` use synthetic inputs. Keep that label visible. Add a dedicated example only with a clear distinction between conceptual examples and measured work.

The archive distinguishes co-authorship, presentation, thesis research, acceptance, revision and publication. One BECITHCON record preserves the two program numbers together because the available material did not establish both full titles. No unverified DOI, missing experiment result or attendance claim should be inferred.

## Credentials and achievements

Copy an original PDF or image plus a proportional WebP preview to `public/assets/certificates/`. Add one object to `data/certificates.json`. Use the exact filenames for `original` and `thumbnail`. Keep the originals immutable. Include `id`, `title`, `issuer`, `date`, `year`, `category`, `kind`, `idNumber` and `description`. An optional verified HTTPS `verification` URL adds an issuer link. Do not guess these URLs. Search, counts and the viewer derive from this list.

The two Paper 271 documents have different purposes. One documents presentation and the other recognition. Preserve both. The original crest and its smaller preview are in `public/assets/crest/`. Award records in `awards.json` contain title, organization, date, summary, credential ID and research ID. The second award uses the original crest. Keep this mapping in `src/app.js`, `src/museum.js` and the generator when reordering awards. Awards lacking an original image display a labeled CV record.

## Other files

- `profile.json` and `social.json` hold identity, photo, contacts and the CV path. The CV and photos live under `public/assets/`. Keep photo metadata stripped.
- `projects.json` holds title, English and Bangla descriptions, model ID, linked research and optional GitHub repository name. Use the model IDs already supported by `src/models.js`. Append new entries to avoid changing indexes used by skills and the graph.
- `education.json` and `experience.json` hold timeline entries. WEBNS describes the duties supplied by Nasif. No job title or employment dates were inferred. The test case is synthetic.
- `skills.json` connects each discipline and its technologies to a description, papers, project indexes and supporting credentials.
- `locations.json` uses name, latitude, longitude, participation context and research IDs. The globe derives the related documents from each linked record.
- `src/library.js` contains the local retrieval index and prepared NOVA answers. Review its specific answers with every content change. Browser queries are processed on the device.
- The English and Bangla interface uses `tr` in `src/data.js`. The hero, biography, principal headings, research summaries, project summaries, navigation and contact prompts have Bangla content. Original titles, documents, technical names, some controls, and parts of NOVA remain in English.

Run `npm run build` and `npm run check`. Verify new entries in the production preview. Neither command publishes the site.
