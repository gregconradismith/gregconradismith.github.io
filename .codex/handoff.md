# Codex Handoff

## Neural-integrator simulator publication — December 8, 2026

Greg approved a CN feedback-and-memory browser simulator, and explicitly requested that new lesson resources appear in a separate section preserving the current/original lesson. New app: `/simulations/neural-integrator-simulator/`; editable canonical source is `simulations/neural-integrator-simulator/`. The source commit is `a6e52fb2bd73723191966bb2b620a10135c3734c`; this following integration records it in provenance and adds the simulation catalogue entry and CI checks. The clean local checkout was first fast-forwarded from `c74caa1` to `d9b1f21`; earlier site/CV changes are preserved.

Verification: 233 numerical checks and 97 controller/export/markup checks pass. Independent direct-matrix RK4 probes across 45 cases agreed within 5.71e-13; 81 pulse-partition cases also passed. Actual desktop and 390-pixel phone previews showed clear plots and no horizontal overflow. Browser tests checked default pulse/100-second decay, exact-neutral retention, along/across perturbations, state-preserving presets, native numeric entry, live Run/Pause, explicit unstable safety stop, restart, CSV/PNG export controls and no console errors. Export handlers completed without resetting the state; downloaded bytes were not separately inspected. No Blackboard announcement was requested. Existing handoff instruction against invoking local Jekyll remains honored; publication is verified by the production Pages build, then live asset comparison.

The public CN lesson is in its separate canonical repository `~/Git/apsc450-computational-neuroscience-blog`. It links this app from Additional resources alongside three approved optional papers. Private instructor research and transfer records belong in `~/Git/apsc450-computational-neuroscience-private`, not this public site. Publication/deployment status should be checked using the exact integration SHA after pulling; no force push is authorized.

Date: 2026-11-05

Repo: `gregconradismith.github.io`

Branch: `main`

## 2026-11-19 Course review crossword on Teaching

- Added the approved two-answer crossword PNG between Courses and Materials and Interactive Models on `/teaching/`, under Course review crossword. Clicking the preview opens the full 1800 by 1391 image.
- The caption is exactly "NSCI/APSC 351 course review crossword." The image is an exact copy of the NSCI 351 version with VOLTAGECLAMP and PHASEPLANE provided, with descriptive alt text and the existing responsive figure styling.
- Published in `ffb5b6bf4c94e355c224502ea9ab8f493214e467`. GitHub Pages run `44583171238` succeeded. Source/front-matter checks, the rendered live page, image-link navigation, exact caption and public PNG byte equality were verified. PNG SHA-256 is `3d2be3631d53413982efccb804cd0186ca30863930c22821ab278ea92abc8d60`. No local Jekyll build was run under the existing handoff instruction. No remaining publication work or blockers.

<!-- codex-transfer-snapshot:start -->
## 2026-06-22 Computer Transfer Snapshot

- Checked on 2026-06-22 from `/Users/greg/Git` before moving computers.
- Ran `git fetch --all --prune`; `main` is tracking `origin/main` unless this status says otherwise.
- Origin: `git@github.com:gregconradismith/gregconradismith.github.io.git`
- Latest commit at refresh time: `41f4c6f 2026-06-21 15:45:23 -0400 Refresh Codex handoff for computer migration`
- On the next machine, read `AGENTS.md` first, then this handoff.
- The working tree was clean before this handoff refresh; after committing the refresh, `git status --short --branch` should again show only the branch line.

Status before this handoff edit:

```bash
## main...origin/main
```
<!-- codex-transfer-snapshot:end -->

Current Git status after the 2026-06-21 migration readiness fetch and before this handoff edit:

```bash
## main...origin/main
```

## Repository Role

This repository builds Greg Conradi Smith's public academic website at:

https://gregconradismith.github.io/

The site uses Academic Pages / Minimal Mistakes with Jekyll. It has been
customized for Greg's academic identity, research profile, teaching materials,
publications, talks, CV-related content, photos, and public links.

## High-Value Context

- `_config.yml` contains the primary site identity: title, description, author
  profile, academic links, collections, plugins, and GitHub Pages-compatible
  settings.
- Main website pages live in `_pages/`.
- Academic collections are configured for `_publications/`, `_talks/`,
  `_teaching/`, and `_portfolio/`.
- `markdown_generator/` contains publication and talk helper notebooks/scripts,
  but generated sample/template content should not be treated as public site
  content.
- `scripts/` includes historical helpers for CV JSON generation and WordPress
  import. Be careful before assuming those helpers are still part of the
  current publication path.
- `package.json` and `CONTRIBUTING.md` still contain upstream Academic Pages
  template language, so do not treat those files as proof that this checkout is
  meant to remain a generic template.
- There is no GitHub Actions workflow in `.github/workflows/` at this handoff.
  GitHub Pages behavior may be configured in repository settings rather than in
  a workflow file.

## Useful Commands

Check status:

```bash
git status --short --branch
```

Check whitespace in the scoped diff:

```bash
git diff --check
```

Check YAML syntax without invoking Jekyll:

```bash
ruby -e "require 'yaml'; YAML.load_file('_config.yml'); YAML.load_file('_data/navigation.yml'); puts 'YAML OK'"
```

Regenerate minified JavaScript after plugin or theme JavaScript changes:

```bash
npm run build:js
```

## Migration Readiness Snapshot

- Checked on 2026-06-21 before moving computers.
- Non-interactive `git fetch --all --prune` completed successfully.
- Root `README.md` points to `.codex/handoff.md` when a root README exists.

Pre-edit Git state after fetch:

```bash
## main...origin/main
```

## Notes For The Next Codex

- Read `AGENTS.md` before changing this repo.
- Do not invoke Jekyll locally unless Greg explicitly reverses this
  instruction. The site build is handled by GitHub Pages / repository settings.
- Keep the site public, professional, and academically accurate.
- Preserve Greg-specific content and customizations. Do not revert pages or
  metadata to upstream Academic Pages examples.
- Be careful with `_config.yml`: Jekyll config changes may require a fresh build
  to verify on GitHub because the config is not always reloaded by a running
  server.
- For publication, talk, and CV changes, look for the source data or generator
  before manually editing generated output.
- Avoid adding local build products or private/nonpublic materials.

## 2026-10-10 Teaching Course Link

- Updated the Cellular Biophysics and Modeling course link in `_pages/teaching.md` to `https://gregconradismith.github.io/cellular-biophysics-and-modeling/`.
- Updated the same link in `scripts/import_wordpress_content.js` to preserve it during regeneration.
- Verified the scoped diff and `git diff --check`; no local Jekyll build needed for this link-only edit.
- Greg authorized committing and pushing this update to `origin/main`. No remaining implementation work or blockers.

## 2026-10-15 Opioid publication citation

- Updated `_pages/publications.md`: Kalajian et al. is published in The Journal of Physiology 604(17):7351-7374 (2026), DOI 10.1113/JP291442. Replaced the under-review status, matched the published title including "in mice", and added the DOI link.
- This is a direct page-text correction; the Academic Pages generator writes collection entries and does not own this bibliography page.
- Verification: inspected the scoped Markdown diff and ran `git diff --check`; no local Jekyll build for this text-only edit.

## 2026-10-18 Approved research website publication

- Applied Greg's approved research review packet to the overview, breathing, receptors, plant diversity, and new SynGAP page. Retained all established research permalinks, earlier-project destinations, and breathing news link.
- Corrected Sakly preprint citation, Zheng author list/equal-contribution formatting, and Edger missing author in the main bibliography. Kalajian final citation was already current; Cooley status remains unchanged.
- Greg confirmed immediately before publication that SynGAP is still under revision at Physical Biology. The bioRxiv API lists the public preprint with no journal publication. The NSF award-data and receptor Jupyter Book links opened successfully.
- Isolated clean clone based on f32a904; preserved the concurrent CV update and all unrelated content. No simulation or CV workspace touched.
- Source checks: reviewed approved text, YAML front matter, permalinks, DOI links, and git diff --check. No local Jekyll build per existing handoff instruction. Publication validation uses GitHub Pages build and live-page checks.
- These are curated page sources. The historical WordPress importer contains older text and must not be rerun over these reviewed pages.
- Publication commit b4cd70a deployed successfully in Pages run 39082609534. All six updated pages and both earlier-project pages returned HTTP 200; browser inspection confirmed the reviewed text and rendered DOI links.
- Follow-up live link checks found the old breathing news URL returned 404. Replaced it with the verified official W&M News archive URL for the same article. DOI redirects resolve correctly; some publisher endpoints deny automated access (403), and bioRxiv rate limits (429); the bioRxiv API verified its record.

## 2026-10-17 Research area ordering

- At Greg’s request, reordered the overview research areas: SynGAP, receptors, neural mechanisms of breathing, mathematical biology of plant diversity. Text and destinations are unchanged.
- Verified the scoped diff and git diff --check; publish through GitHub Pages and confirm the live ordering.

## 2026-10-17 Project title refinement

- Greg chose “Pattern formation and genome evolution.” Updated the research overview label and corresponding project-page title, retaining /research/petal-patterns/ and the requested project order.
- Checked the scoped diff and whitespace; verify GitHub Pages deployment and both live labels.

## 2026-10-19 One-page research summaries

- Reviewed the four supplied research summaries against primary publications and the latest curated research pages. Fast-forwarded the clean checkout from 1559699 to d0354ce before editing, preserving Greg's latest research-area order and page content.
- Published four one-page PDFs in `files/research-summaries/`, with the corresponding revised DOCX files retained there as editable sources. Added one PDF link beside each matching area in `_pages/research.md`; preserved the existing project links and ordering.
- Important corrections: restored Grover CJ to the 2020 eNeuro citation and supplied its article number; qualified the 2024 calcium-uptake result as partial inhibition, and calcium-release inhibition as slowing or stopping sighs; specified neonatal mouse slices for the 2026 result. Also clarified homeolog terminology and qualified the Turing model's mechanistic interpretation. Receptor and SynGAP scientific text did not require substantive correction.
- Applied the corresponding citation and calcium wording corrections to `_pages/eupnea-sigh.md` and the missing-author correction to `_pages/publications.md`. Retained the previously user-confirmed Physical Biology revision status. Historical WordPress import sources remain untouched, per the curated-page ownership decision above.
- Verification: rendered and visually inspected all four final DOCX/PDF pairs; confirmed exactly one page each and working PDF reference links; checked document metadata and absence of tracked changes/comments; ran `git diff --check`. No local Jekyll build for these text/link additions, per the existing handoff instruction.
- Publication commit: `515298a7a6508a2b763550f7412176653a69954b`. GitHub Pages run `39261982185` completed successfully. All four public PDFs returned HTTP 200 and matched the local SHA-256 values byte for byte. Live HTML and browser inspection confirmed all four topic-matched links and both public text corrections.
- No remaining work or blockers. Future revisions should edit the DOCX sources and regenerate/inspect the PDFs before publication.

## 2026-10-19 SynGAP summary author credit

- At Greg's request, the summary now names Greg Conradi Smith, Jen Bestman and Sarah Sakly together beneath the title. Moved the NSF project descriptor to the next line and updated document author metadata to include all three.
- Updated the editable DOCX and regenerated the PDF in `files/research-summaries/`, retaining the existing research-page link. All body text and references are unchanged.
- Verification: rendered and visually inspected the result; still exactly one page, with five reference/footer hyperlinks retained. Independent paragraph comparison confirmed that only the byline/subtitle changed. `git diff --check` passed.
- Published in commit `59592622235463700c35731c1ae70700c5ecb376`; Pages run `39263108830` succeeded. The live PDF returned HTTP 200, contained all three authors and matched the reviewed local PDF byte for byte (SHA-256 `1e708cc3f0b4d3ecf7c5b97a28b56f3155957ad0e7e8ec1c520a8157a7396715`).
- No remaining work or blockers.

## 2026-10-19 Research summary footer removal

- At Greg's request, removed the entire Academic webpage / Bibliography footer paragraph and its two hyperlinks from all four one-page research summaries. Keep these footers absent in future exports.
- Updated all four DOCX sources and regenerated the four PDFs at the existing public URLs. Independent comparison verified that all other paragraphs and author metadata are identical, including the three-author SynGAP byline. Publication/reference links remain active.
- Verification: rendered and visually inspected all four final documents, confirmed exactly one page each and absence of the footer, and ran `git diff --check`.
- Published in commit `15ad111b561c7c97ba843db58a31078709df6421`. Pages run `39263634225` succeeded. All four public PDFs returned HTTP 200, lacked the footer, remained one page and matched the reviewed local files byte for byte.
- No remaining work or blockers.

## 2026-10-19 Plant research summary author credit

- At Greg's request, added Arielle Cooley, Emily Simmons and Ron Smith as authors of the Puzey summary. The top byline now reads Greg Conradi Smith, Joshua R. Puzey, Arielle Cooley, Emily Simmons and Ron Smith; document author metadata includes all five.
- Updated the editable DOCX and regenerated the PDF at the existing public URL. All body text and references are unchanged; the removed website/bibliography footer remains absent.
- Verification: rendered and visually inspected the final document; exactly one page with six reference hyperlinks. Independent comparison verified that only the byline and author metadata changed. `git diff --check` passed.
- Published in commit `2bfe6e6101c1b111a32faaea553338245785360b`; Pages run `39264486889` succeeded. The live PDF returned HTTP 200, contained all five authors, remained one page and matched the reviewed local file byte for byte (SHA-256 `a9bd062404d4261ba4b6539c443006646712011744701a6f4f16cba1bb7d7c73`).
- No remaining work or blockers.

## 2026-10-19 Research summary funding acknowledgments

- At Greg's request, added concise, linked funding acknowledgments to each of the four DOCX/PDF summaries. Verified support through primary publication acknowledgments, official NSF award API records and the public CV. Grant lists describe support for the summarized work, including past awards.
- SynGAP: NSF DMS-2619756 (Conradi Smith and Bestman) and DMS-1951646 (Conradi Smith). Official award 2619756 confirms September 2026-August 2029. Moved the existing award entry from the references to Funding and removed the obsolete body citation [3]; retained both scientific references.
- Receptors: NSF DMS-1951646 and DMS-1121606, the latter explicitly supporting the foundational 2017 cycle-basis paper.
- Breathing: NIH/NCCIH R01AT010816, NIH/NHLBI R01HL104127, NSF DMS-1951646; the opioid study acknowledges NIH/NINDS R21NS134005 and William & Mary's Office of Graduate Studies and Research. Attribution follows the 2020, 2024 and 2026 papers.
- Plant collaboration: selected NSF DEB-2031275, DEB-1754080, DEB-1754075, DEB-1655311, DMS-1951646 and DMS-1121606 plus microMORPH training support; NIH/NCCIH R01AT010816; Murdock life-sciences awards 2015270 and 2013265; William & Mary research awards and the Biomathematics Initiative. This credits support to the named collaborators without listing unrelated collaborators' grants.
- Kept all author lines and metadata, scientific text and removed website/bibliography footers. Slightly tightened paragraph/reference spacing in the plant summary to accommodate its funding list without reducing the body font.
- Verification: independent source/paragraph QA; rendered and visually inspected every final page; confirmed exactly one page each, active reference/funding links and `git diff --check`.
- Publication commit `f2ace2538c69b6f5268229378d1423f778cde51b`; Pages run `39267155180` succeeded. All four live PDFs returned HTTP 200, matched the reviewed local bytes and contained their verified funding lists. No remaining work or blockers.

## 2026-10-19 Breathing summary author order and laboratory link

- At Greg's request, the one-page breathing summary now lists Christopher A. Del Negro first and Greg Conradi Smith second beneath the title. Updated document author metadata to match.
- Added the verified Del Negro Laboratory link, https://people.wm.edu/~cadeln/, directly beneath the byline. Removed the sentence "Del Negro and I contributed equally to this study." from the 2024 study paragraph. Other scientific text, references and funding are unchanged; the previously removed footer remains absent.
- Updated the DOCX source and regenerated its PDF at the established public URL. Independent paragraph/link QA and rendered visual inspection passed; exactly one page with eight active links. `git diff --check` passed.
- Published in commit `3a6589754cd6a0e6611d7e765bd5d183dfc2315b`; Pages run `39268107453` succeeded. Live PDF returned HTTP 200, matched the reviewed local bytes (SHA-256 `60cd07bb3b173fdeaa93e63deff10606df56ddf5c3eb3ab11c9dfa548a97ceab`) and verified all requested changes. The laboratory URL also returned HTTP 200.
- No remaining work or blockers.

## 2026-10-19 Academic website URL under summary authors

- At Greg's request, added the clickable full URL https://gregconradismith.github.io/ immediately beneath the author list in all four one-page research summaries. Retained the Del Negro laboratory link and SynGAP project descriptor on subsequent lines.
- Updated all four DOCX sources and regenerated their PDFs at the established public URLs. All other paragraphs and author metadata match the prior versions; the previously removed website/bibliography footer remains absent. Reduced the plant summary title's following space from 15 to 7 points to keep its one-page layout without reducing fonts.
- Verification: rendered and visually inspected all four documents; confirmed one page each and active homepage links (9, 16, 6 and 5 total PDF links for breathing, plant, receptors and SynGAP). Independent paragraph/link QA and git diff --check passed. Existing author credits, funding, references and breathing sentence removal were retained.
- Publication commit 87ae5944d8f7c937986a38b4da5b16476e99a592; Pages run 39269183837 succeeded. All four live PDFs returned HTTP 200, matched the reviewed local files byte for byte, and placed the clickable homepage URL on the line directly after the authors. No remaining work or blockers.

## 2026-10-19 Plant summary contribution sentence removal

- At Greg's request, removed exactly the sentence "Puzey and I contributed equally to this study." from the plant research summary's mobile-DNA paragraph. Retained citation [6] immediately after the preceding sentence.
- Updated the DOCX source and regenerated the PDF at the existing public URL. Independent XML comparison verified that only the requested sentence and its leading space changed; author metadata, run formatting, all other paragraphs and hyperlink relationships are identical.
- Rendered and visually inspected the final document: clean one-page layout, with all authors, academic website URL, references and funding retained. All 16 PDF hyperlinks match the prior version. git diff --check passed.
- Publication commit 15dcb1bbd7a072be625c353644b8766132a79e82; Pages run 39269810914 succeeded. Live PDF returned HTTP 200, omitted the sentence and matched the reviewed local bytes (SHA-256 437c2a53022a8aa971629037a8677bc778e8a313792b6fd652f2a7aa90716ed3). No remaining work or blockers.

## 2026-10-19 Superscript citation format in all summaries

- At Greg's request, converted every inline numeric citation in the four research summaries from bracketed text to native Word superscript numbers immediately after punctuation. Combined citations use a superscript comma-separated group (1,2). Reference-list labels now use baseline numbers followed by a period; reference entries retain their normal font size.
- Updated all four DOCX sources and regenerated their PDFs at the established public URLs. Independent per-character/XML QA verified that prose, authors, paragraph/run formatting outside citations, metadata, funding and hyperlink relationships are unchanged. All prior requested removals and the header homepage links remain intact.
- Rendered and visually inspected all four final pages: each remains one page with clean raised citations and matching reference labels. PDF font/baseline checks confirmed true reduced-size superscripts; all 9, 16, 6 and 5 existing links (breathing, plant, receptors, SynGAP) are retained. git diff --check passed.
- Publication commit 99860bfb56279fada4dacde2fa4d2cffe5403cea; Pages run 39270483584 succeeded. All four public PDFs returned HTTP 200, matched the reviewed local files byte for byte and passed the superscript/reference/link checks. No remaining work or blockers.

## 2026-10-19 Richard Hammack affiliation in receptor summary

- At Greg's request, the receptor summary now reads "In collaboration with Richard Hammack (Virginia Commonwealth University), I developed..." in its equilibrium-allostery paragraph.
- Updated the DOCX source and regenerated the PDF at the existing public URL. Independent ZIP/XML QA confirmed that the affiliation insertion is the sole source change; metadata, formatting, native superscript citations, hyperlinks and funding are unchanged.
- Rendered and visually inspected the result; it remains one page, with all three superscript citations and six links retained. git diff --check passed.
- Publication commit 8486d5d7291ae0d1678a476ebb2dabe139ad301d; Pages run 39270959942 succeeded. The live PDF returned HTTP 200, contained the exact affiliation and matched the reviewed local file byte for byte (SHA-256 72978ce14f96504982f6f75ef389de54d0648b14e28b50059937fec18a5ba17b). No remaining work or blockers.

## 2026-10-19 SynGAP summary ongoing-work revisions and overview delinking

- At Greg's request, removed the subtitle "NSF project on the postsynaptic density" and changed the opening to "The computational biology laboratory is currently funded to study...". Removed the body sentences "The manuscript is under revision at Physical Biology." and "The award supports this work from September 2026 through August 2029.". Retained the superscript citation after the preceding scientific sentence.
- Kept authors, homepage URL, scientific text outside these edits, references and funding intact. The reference-entry revision status and funding dates remain; Greg targeted the two body sentences.
- Removed only the SynGAP one-page PDF link from the Research areas list in _pages/research.md because this is ongoing work. Keep both its DOCX and PDF in files/research-summaries/ with the other summaries. Preserve the SynGAP project-page link/description and the other three PDF links; do not restore the summary link without Greg's request.
- Verification: independent DOCX/XML and page comparison; rendered and visually inspected the final one-page PDF; preserved both native superscript runs and all five hyperlinks; git diff --check passed. Metadata and all other document/page content are unchanged.
- Publication commit 6107a11e6917dabff95b0a60b069c62f8ef0df64; Pages run 39271543993 succeeded. Live research HTML verified the requested link removal and retained project/other PDF links. Both retained public files returned HTTP 200 and matched local bytes; PDF SHA-256 955a52699229647a2b4602adee3b8fcd0faf95563f38e335c70860896389d384. No remaining work or blockers.

## 2026-10-19 Reference font size matched to body text

- At Greg's request, raised all reference text, including DOI/URL hyperlink runs, from 8.5 to 11 points in all four research summaries. References now match the 11-point body text; retain this size in future edits. Updated all four DOCX sources and regenerated the four PDFs.
- Kept every paragraph, reference, author, metadata field, citation superscript, funding paragraph and hyperlink destination unchanged. Independent package/XML QA verified all 14 reference paragraphs and 41 text runs, including all 14 reference hyperlinks, are explicitly 11 points.
- To retain one page without reducing body fonts or cutting text, changed breathing summary margins to 0.6 inch on all sides; changed plant summary margins to 0.5 inch and Normal line spacing from 1.02917 to single. All paragraph spacing is otherwise unchanged. Receptor and SynGAP required no layout changes.
- Verification: rendered and visually inspected all four final pages; confirmed exactly one Letter page each, PDF reference glyphs at 11 points throughout, native superscripts and every link destination retained, and git diff --check passed. Content bottoms are within their page margins.
- Publication commit da28f672053421e99a9124ed32bcf4f3b7c860d4; Pages run 39275886993 succeeded. All eight public DOCX/PDF files returned HTTP 200 and matched local bytes. Live research overview retains the three published-summary links; SynGAP remains delinked as requested. No remaining work or blockers.


## 2026-10-24 Academic simulation integration

- Consolidated six public standalone apps under `simulations/`, with native `/simulations/` index and main-navigation/Teaching links. Original repositories and old published URLs are preserved. See `.codex/simulation-integration.md` and `simulations/provenance.json` for inventory, source commits, license status, integration patches and verification.
- Fixed integrated PWA cache isolation; retained model behavior, references, assets and original source links. No private contents imported or excluded repositories changed.
- Pre-publication Jekyll build, numerical suites, asset/path audit, generated-runtime byte comparison, and six desktop/mobile Chrome checks passed; three caches coexist and offline PolyQual works. Local Ruby 4 build compatibility support is ignored and does not change published dependencies.
- Published integration commit `b339eaa5d14e75ceaa50dfd389490155791ed42d` to `main`; GitHub Pages run `40117186854` succeeded. `/simulations/` and Teaching entry verified in Chrome. All six published nested apps passed the same desktop/mobile/interaction checks with no JS errors or missing app resources; three PWA caches coexist and offline PolyQual reload passed. All 38 runtime/provenance assets returned HTTP 200 and matched reviewed local bytes. All six original standalone URLs still return HTTP 200. No remaining blockers.


## 2026-10-24 Follow-up link audit and archival gate

- Greg authorized updating links across accessible repositories and archiving originals only when no other owned current default branch retains links to them. This supersedes the earlier no-archival request; no deletion is authorized. Exam repositories remain read-only unless separately approved.
- Academic app source navigation now uses local provenance instead of original-repository hyperlinks. `simulations/provenance.json` retains owner/name and immutable source commits as non-hyperlinked data; README live links point to the academic copies. Source credits and scientific references remain intact. PWA shell caches bumped to v2.
- Full audit and archive-state results follow separately; do not infer archival eligibility from the earlier migration completion.

- Follow-up publication commit `ec4b3b9`; Pages run `40118009689` succeeded. All six public replacement apps passed desktop/mobile controls and resource checks again; three v2 PWA caches coexist and offline PolyQual reload works.
- No original repositories were archived: the broader current-source audit still has external repository references and binary-document coverage limits. Detailed audit evidence remains private to the task workspace; do not claim zero links or archival completion. Old public app URLs remain enabled.


## 2026-11-05 Author byline

- Updated `author.bio` in `_config.yml` to "biology as a mathematical science, science among the liberal arts" at Greg's request. The shared author-profile include renders this value across the site; no duplicate source byline required changes.
- Verification: parsed the YAML and asserted the exact requested byline; inspected the one-line config diff; `git diff --check` passed. No local Jekyll build for this text-only change, consistent with the existing handoff instruction.
- Greg authorized committing and pushing all pending website edits on 2026-11-05. Included this change with the simulator publication; the exact byline is verified on the live simulations page.

## 2026-11-05 FitzHugh–Nagumo network simulator

- Added the standalone classroom simulator at `simulations/fitzhugh-nagumo-network/` and a catalogue entry under Dynamical systems and excitable cells. It offers excitatory/inhibitory coupling, one to twelve neurons, phase-plane nullclines, voltage traces, and spike times. The latest None/All follow controls and lower-left nullcline labels are retained.
- The initial app commit provides an immutable public source record in this website repository. `simulations/provenance.json` records its exact commit and path; the integration adds only academic-site return/provenance navigation. No separate upstream repository is required and no other course content is included.
- Verification: numerical and interaction suites passed, including 72 bounded parameter runs, paired synchronization/alternation examples and half-step agreement, the entire nullcline family, label placement, None/All controls, live coupling, and playback. Reviewed the public files for paths and runtime dependencies; all app code/styles remain inline. No local Jekyll build per the existing instruction. GitHub Pages and live browser/content checks passed (details below).
- Included all pending website changes from the original checkout: `_config.yml` author byline and the corresponding handoff notes. The original checkout was fast-forwarded to the published commits and is clean; its temporary safety stash was removed after verifying all pending edits were included.

- Published source commit `803b3752ead69524ec27b986d06cf497e4c23be4` and integration/byline commit `a3d6538d09cff028089a1c3928df3eb89f4bdbdc`. [Pages run 42040352855](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42040352855) completed successfully. The live catalogue contains the new simulator link and exact requested byline. The simulator and provenance returned HTTP 200 and matched local bytes; simulator SHA-256 `cd28656ecc8c1f53d0a461387619f4eebeb086d140e7cb3c12bb300158c1c37a`.
- Followed the live catalogue link and checked both connection modes and the None selection. The pair readouts showed 0.0 degrees for excitation and 179.9 degrees for inhibition, with no browser console warnings/errors. Local nested-path rendering and navigation were also inspected. No remaining implementation work or blockers. This final handoff update changes no runtime content.

## 2026-11-05 From neurons to brain waves

- Greg authorized building and publishing the proposed population/EEG teaching simulator in the existing simulations catalogue. Added `simulations/neurons-to-brain-waves/`, with a catalogue link under Dynamical systems and excitable cells. Source commit `b7b06324bc7fa1e5d41cb4614e79d8981f64d463` contains all runtime files, return/provenance navigation, README, and verification scripts. The provenance record points to this public repository and exact source path.
- Four linked canvas views show 20–500 phase oscillators, a crossing raster, a normalized signed current-dipole average with group/example traces, and its power spectrum. Three presets illustrate dispersed activity, common-phase locking, and balanced alternating groups. R1 and R2 distinguish one-phase alignment from concentration modulo half a cycle; R2 is labeled Half-cycle alignment to avoid implying exactly two groups.
- Natural frequency, coupling, frequency variation, and independent phase noise act live. Common input resets phases ideally and Scatter phases randomizes phases, preserving time/history. Waveform/orientation controls immediately reproject the retained field from saved phase Fourier components; neuronal timing and the raster remain unchanged. Count/preset/restart controls supply six seconds of history; count has explicit Apply/Enter controls. Slow-motion playback is separate from frequency.
- The model is an educational phase/dipole abstraction with arbitrary signal units and a population-size normalization, not a fitted EEG/head model or an inhibitory-synapse mechanism. Mathematical and EEG modeling references, model assumptions, and measurement conventions are visible in the app and README. All assets are local, without external runtime dependencies or private paths/data.
- Verification: numerical and interaction suites passed. Checks cover seeded dynamics, locking and antipodal cancellation, orientation and waveform reprojection, transient pulse/dephasing, successive crossing events, PSD normalization, timestep convergence, 500-neuron extremes, live-control continuity, count Apply/Enter, fixed plot scales, and playback. Signal sampling was raised to 250 Hz with a 1024-sample PSD (4.096 s; 0.244 Hz bins) to avoid aliasing a 60 Hz harmonic. RMS uses true root-mean-square, including DC.
- Browser checks passed at the nested local path, including common-input alignment/dephasing, 500-neuron advancement, smooth and reversed dipole geometry, and narrow-screen layout at 390 px with no horizontal overflow or console warnings/errors. No local Jekyll build per the existing handoff instruction. Published through GitHub Pages; live verification passed as recorded below.

- Published integration commit `44c7cf40abf79db4da2bfbbd4e19d45f32b4bc03`; [Pages run 42046571742](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42046571742) completed successfully. The live catalogue entry was followed in the browser. All four runtime files plus provenance returned HTTP 200 and matched local bytes. Index SHA-256: `77b3fc719cdfd571a2a9ccfa84d8188f6eadabd352da26785b9327ca699338e0`.
- Live browser checks confirmed the alternating preset at R1≈0, R2≈98%, and nearly zero field; reversing group B raised the field RMS to 0.705 a.u. with a 10 Hz peak while phases/time remained unchanged. Restoring orientation and adding the second harmonic yielded a 20 Hz peak and RMS 0.243. Together gave R1≈98%, 10 Hz, and RMS 0.694. No console warnings/errors. Local responsive checks also passed at 320 px and 390 px with no horizontal overflow.
- The regular website checkout was fast-forwarded to the publication commits. This final handoff update changes no runtime content. No remaining implementation work or blockers.

## 2026-11-05 Brain-waves simulator: one-population simplification

- Greg requested one population with each neuron's contribution additive. This revision supersedes the earlier two-group interface and mathematical model. Every source now contributes `cos(theta_i)` with equal positive weight `1/N`; the plotted field averages all neurons. Individual signed current deviations can still offset at scattered phases. The app and README explain this convention plainly.
- Removed group A/B assignments and colors, orientation reversal, the waveform selector, second-harmonic coupling, the alternating preset, group traces, and the R2 meter. The interface retains Independent neurons and Lock together, one alignment meter, the raster, population signal, spectrum, common input, and phase scattering. Natural frequencies span one distribution across the whole population.
- Neuron count now accepts any integer from 20 to 500, with Apply/Enter, so no even-population requirement remains. Source commit `fc3cd1c7d3138ebb563d4aff1f77473d142ba722` contains the complete reviewed app and both verification scripts. Updated the catalogue wording and provenance to this source, retaining the preceding commit as history.
- Numerical and interaction suites passed: exact averaging of every neuron, integer/odd counts including 21, 119 and 499, collective synchronization, phase reset/dephasing, seeded noise, parameter extremes, numerical convergence, true RMS/PSD normalization, removed group/geometry controls, live-control continuity, Apply/Enter, playback, and fixed plot scales. Independent semantic review confirmed one positive weight per source and that six faint traces are examples only.
- Real browser checks passed at the nested local path: 499-neuron count retained, common input aligned phases near 100% before dephasing to 13% after one model second, and sustained coupling produced alignment near 98% with a 10 Hz rhythm. No console warnings/errors. The 320 px layout has no horizontal overflow. No local Jekyll build per the existing instruction; publication uses GitHub Pages and separate live checks.

- Published integration commit `f9dedd8fe12f88d4d8bf19df76d1997dc7a9edac`; [Pages run 42062707406](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42062707406) completed successfully. All four live runtime files and provenance returned HTTP 200 and matched reviewed local bytes. The live catalogue describes one population with equal contributions. Index SHA-256: `e57bd4826dca996f65fdad0a2820e11bb4021ddef963773bf05b2ca4c035cdc7`.
- Reloaded the public simulator and confirmed only Independent neurons/Lock together presets, one blue population/raster, one alignment meter, and no dipole/group controls. Live Apply accepted 499 neurons; explicit advancement retained that count and produced alignment 98%, RMS 0.695, and a 10 Hz peak. With 200 neurons, the corresponding RMS was 0.694. No browser console warnings/errors. A full-page screenshot was inspected.
- The regular website checkout was fast-forwarded to the publication commits. This final verification note changes no runtime content. No remaining implementation work or blockers.

## 2026-11-05 Brain-waves simulator: logarithmic PSD display

- Greg approved renaming Rhythmic power to Power spectral density and making a fixed logarithmic y-axis the default. Source commit `70c3a5bd6b54c4a467bc083d9da8cf770bc093a2` adds the Log / Linear selector: Log spans 10⁻⁶–2 a.u.²/Hz; Linear retains 0–2. Both preserve absolute power comparisons across experiments. Values below the log display floor, including zero, are drawn at the baseline without modifying the computed PSD.
- The choice persists across presets, Restart, count changes, and time-window changes. Scale switching redraws the cached spectrum without advancing or reconfiguring the model. `model.js` is unchanged. Updated the app explanations, README, source record, and interaction checks.
- Numerical and interaction suites, JavaScript syntax, and scoped whitespace checks passed. Tests cover exact log/linear mappings, unchanged model/history/raw power and cached switching, finite zero/below-floor plotting, equal physical scales across presets, and selector persistence. Real browser checks confirmed a visible weak asynchronous peak, unchanged paused clock/RMS/peak on scale switching, and a readable 320 px layout with no horizontal overflow or console warnings/errors. No local Jekyll build per the existing instruction. Pages deployment and live verification follow below.

- Published integration commit `b70d8908da0dc581e23f2a26738bb58521b52d09`; [Pages run 42068956509](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42068956509) succeeded. All four live runtime files and provenance returned HTTP 200 and matched reviewed local bytes. Index SHA-256: `cf2117b8ec563f309174ea62a9af943b353ce87a48d18c48cd7a2b81cda47cc6`. The live catalogue link remains present.
- Reloaded the public app and verified Log is selected by default. Switching to Linear while paused retained t = 8.47 s, RMS 0.038, and peak 10.6 Hz. Lock together retained Log and gave 98% alignment, RMS 0.694, and a 10 Hz peak. Independent neurons showed the weak peak clearly on the same log axis (RMS 0.039, peak 9.7 Hz). No browser console warnings/errors. Saved and inspected a full-page screenshot.
- The regular website checkout was fast-forwarded to the publication commits. This final handoff note changes no runtime content. No remaining implementation work or blockers.

## 2026-11-05 Brain-waves simulator: phase-vector chain and full spread

- Greg requested all contributing phase arrows as a head-to-tail sequence from the wheel center to the big arrow tip, plus frequency spread up to ±100%. Source commit `9cf6f76b0308d00a4573c4a91246ccdd86aac05e` adds an orange chain with exactly one segment per neuron in neuron order. Every segment is 1/N of the wheel radius, so their sum matches the existing dark mean phase vector. The dot display and normalized alignment arrow remain. Added a legend, accessible description, and explanation of normalization; individual segments are naturally small for large populations.
- Extended both UI and model spread bounds from 40% to 100%, retaining the 12% default/preset spread. Natural frequencies now reach 0–2 times the selected mean; the UI's 30 Hz maximum gives a 60 Hz fast edge. Dynamics, integration, sampling, signal averaging, and PSD calculations are otherwise unchanged.
- Numerical and interaction suites, JavaScript syntax, and scoped whitespace checks passed. Checks cover exact chain continuity, count, length, direction, and endpoint for N=20/21/200/499/500; live 100% spread preserving state/history; zero-frequency static/no-crossing behavior; 60 Hz PSD resolution/normalization; full-bandwidth convergence and finite 500-neuron extremes. Browser checks confirmed ±100% control input, 20-neuron chain rendering and advancement, and a readable 320 px wheel/legend with no horizontal overflow or console warnings/errors. No local Jekyll build per the existing instruction. Pages publication and live checks follow below.

- Published integration commit `580ee467a3da932f0cebef587be706028282a0c3`; [Pages run 42080223770](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42080223770) succeeded. All four live runtime files and provenance returned HTTP 200 and matched reviewed local bytes. Index SHA-256: `f32bf5060f7928352e01369ec06224c68ee1739fd1835a449af86a2cb3b353c6`.
- Reloaded the public app and confirmed the new chain legend/accessibility description and ±100% slider endpoint. Applied 20 neurons and advanced to t = 7 s at full spread; the chain and broad signal/PSD rendered correctly. No browser console warnings/errors. Saved and inspected a full-page screenshot. The canonical website checkout is synchronized; this verification note changes no runtime content. No remaining implementation work or blockers.

## 2026-11-10 Determinantal identities talk

- Added the February 19, 2021 William & Mary Biomath Seminar entry to the curated `_pages/talks.md` page. Corrected the title-slide spelling to “determinantal” in the listing and credited Emily Simmons, Josh Puzey, and Arielle Cooley for the model discussed in the slides.
- Published the original 47-page PDF at `/files/talks/2021-02-19-dodgson-condensation.pdf` in `d64e1f2550d44b72fdb76512cdff6854500e1003`. The Academic Pages talk generator creates unused collection entries and does not own this page.
- Verified front matter, descending year headings, `git diff --check`, slide rendering, and byte equality between the upload and the PDF in the GitHub Pages build artifact. The built Talks HTML contains the expected title and slides link. PDF SHA-256 `ccbd9690af7a59d54191ecf90e94e02829d09be54bd6227389d9a77917204a81`.
- [GitHub Pages run 42839866650](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42839866650) succeeded. The canonical `/talks/` page displays the entry under 2021, and its PDF link returned HTTP 200 with bytes identical to the source. No remaining publication work or blockers.

### Abstract follow-up

- Replaced the initial 2021 talk summary with Greg's supplied abstract. Used the existing collapsed-by-default `Abstract` disclosure markup and kept the slides link below it. Source wording and whitespace checks passed. Publication commit `b554a9ff1ff24d7ef91af2652c761b119cd2b46f`.
- [GitHub Pages run 42841359250](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42841359250) succeeded. The live 2021 entry has the supplied abstract inside the closed disclosure, and its slides link is outside the disclosure. No remaining publication work or blockers.

### Talks layout follow-up

- Italicized *Mimulus*, *Alice in Wonderland*, and *Through the Looking Glass* in the 2021 abstract. Grouped all 11 titles, disclosures, and optional links in `.talk` wrappers. Scoped the Sass spacing rules to those wrappers, with 0.25 em from title to disclosure and 1.5 em between talks in the same year. The year headings retain their existing spacing.
- Source comparison confirmed the only content changes were the three emphasis spans. Kramdown rendered all 11 groups, six year headings, and the separate slides link. Chrome previews at 1280 and 390 px confirmed the title gap shrank from 23.4 to 4.5 px on desktop and 20.8 to 4 px on mobile, with 27 and 24 px respectively between consecutive talks in a year. Both previews verified the disclosure and separate slides link. No horizontal overflow at 390 px. `git diff --check` passed. GitHub Pages builds the complete site per the local Jekyll instruction above. Publication commit `60c7c20ebf24de57f94608b379a1b51b46f6ac48`.
- [GitHub Pages run 42843255747](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42843255747) succeeded. The live canonical Talks HTML and `main.css` match the build artifact byte for byte. No remaining work or blockers.

### Four existing talk slide decks

- Added Slides (PDF) links below the abstracts for Parking functions, the Cahn-Hilliard seminar, Epistemic networks for the misinformation age, and Genetic algebras. Published the full 41-slide Cahn-Hilliard deck and the 25-slide Epistemic networks and 45-slide Genetic algebras decks as exact copies under `files/talks/`.
- Corrected the Parking functions cover date to `2025 September 12` in the public PDF by updating the embedded vector glyph and its local shadow. The title-slide change is confined to the corrected digit and shadow, and slides 2–44 render identically. Text extraction, PDF metadata, source hashes, link placement, and `git diff --check` verified.
- Publication commit `9d25c55b796f76fac06067ef703e07f520a769e4` deployed successfully in [GitHub Pages run 42845986177](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/42845986177). Verified the canonical Talks page shows each new link under its correct abstract, all four PDF downloads returned HTTP 200 and matched the reviewed bytes, and the live Parking functions PDF extracts `2025 September 12`. Corrected Parking functions SHA-256 `5afee7c467e915833c19d1a5cfe9a134c782c840bb51abdbc438b8125fe24795`. No remaining work or blockers.

## 2026-11-17 Action potential propagation simulator

- Added the standalone Hodgkin–Huxley cable simulator at `/simulations/action-potential-propagation/` and listed it under Dynamical systems and excitable cells. The public source commit `8d16f086d71a7ddf6d6c85d5a0855f5c20b8e79b` contains the original HTML. The integrated copy adds academic-site navigation, and the catalogue and provenance record link to the new app and its source.
- Source inspection confirmed identical model and UI scripts in the original and integrated copies. Offline Chrome verified the two plots, Play/Pause, keyboard scrubbing, geometry and probe controls, and the default conduction speed of 18.7 m/s. The site uses the existing GitHub Pages build and nested URL. No local Jekyll build was run.
- Published the app and academic icon in commit `49a6b1fd1a400b7ab443d8d89c55d1c9a8ca6e35`. GitHub Pages run `44084926218` succeeded. Followed the live catalogue link in Chrome and verified Play/Pause, a recording-site change, and return/provenance navigation. The final live HTML and icon matched the reviewed files.

### Repeat stimulation and periodic boundaries

- The simulator now accepts exact axon lengths from 10 to 40 cm and can deliver multiple 0.5 ms pulses on a continuous Hodgkin–Huxley state. Playback and scrubbing use bounded voltage history. Stimulate applies at the latest simulated time, while changes to geometry or boundary conditions start at rest. The periodic toggle joins the endpoint cells. First-spike speed is reported only when both probes can measure the same front before a second pulse.
- Numerical checks preserved the sealed-cable benchmark and confirmed periodic propagation, collision of the fronts, refractory failure of an early repeat, propagation after recovery, and stable behavior at the geometry extremes. Offline Chrome checks covered the new controls, keyboard and touch interaction, replay history, and layout down to 320 px. The public source revision is `09145d12a293e0693f0bc3cc2f93a72e26be14f0`.
- Published in `fa6ed62abff2883664a018ac2ed83410e8e15c27`. Pages run `44087760448` succeeded. The catalogue entry and canonical simulator URL serve the upgraded version, and the live app bytes match the reviewed source.

### One-way launch and saltatory propagation

- Periodic mode now offers **Stimulate one way**. A temporary upstream shunt suppresses the reverse wave during launch while keeping the endpoint coupling periodic. After the shunt releases, a lap readout counts forward passages at the join. The ordinary stimulus on a ring still launches two fronts. For a first one-way launch, both probes can measure the same front even when B is beyond the midpoint.
- **Myelinated (saltatory)** uses Hodgkin–Huxley active membrane at visible, enlarged nodes, with lower capacitance and leak in the passive internodes. Recording sites snap to nodes. Axon type, length, diameter, and boundary changes start a fresh run. The public source revision is `4cf035b6ecd04a6254d45b36a06fdf6df4d865f9`.
- Numerical checks confirmed successive node activation and repeated laps in both axon types at default and extreme geometries. At the default geometry, the mature lap period is about 12.87 ms without myelin and 10.76 ms with myelin. Refining the myelinated cable grid retained the same sequence and lap timing. Offline Chrome passed both modes, ordinary and one-way stimulation, node selection, and layout down to 320 px. The standalone and hosted copies have identical model and UI scripts.

### Paired pulses and space–time plot

- **Stimulate twice** schedules a second ordinary pulse on the model clock. The interval is entered in milliseconds between pulse onsets. Pause and historical playback leave the schedule intact, while reset discards it. At default sealed geometry, 1 ms gives one propagated spike in both axon types and 8 ms gives two.
- The collapsible **Space–time plot** displays the voltage history with time along the horizontal axis, distance along the vertical axis, the pulse onsets, and the playback cursor. In a ring, a forward track reaching the top reappears at the bottom. The plot uses the same bounded voltage samples as the other views. The full public source is `265c4ae3060a42c9f4ae844b15d872c218bbc2de`.
- Published in `b794ae4f68727463b7d3a1314a425ca9f8beee30`. Pages run `44092132239` succeeded. The live academic catalogue contains the revised link description, and the canonical simulator HTML matches the reviewed source.

## 2026-11-17 Passive cable equation simulator

- Added an offline-capable teaching simulator at `/simulations/passive-cable-equation/` under Biophysics and qualitative reasoning. The finite sealed cable supports a signed central current pulse and conductance-driven EPSP/IPSP inputs. The probe, geometry, attenuation curve, finite-cable steady reference, voltage traces, spatial snapshot, and peak readings expose passive spread. The public standalone source is `150f7b8cf8285506e4b30a4d25fa1e0a47734aa7`.
- Numerical checks verified symmetry, linear scaling for injected current, polarity and driving-force scaling for the EPSP/IPSP, convergence, and agreement with the analytical steady solution. Offline Chrome passed all three modes, geometry and probe changes, keyboard playback and scrub, and 320–1280 px layout. The web copy adds only academic navigation and the existing favicon.
- Published in `7a54058342de27855499f86288a19488c143427e`. Pages run `44097435460` succeeded. Live Chrome verified both simulator links, the passive controls, and attenuation readings.
- Added the Action Potential Propagation Simulator and Passive Cable Equation Simulator immediately after the Fall 2026 Calendar in NSCI 351 Blackboard. Both were verified visible to students.

### Passive cable space–time plot

- Added a signed voltage heatmap with time on the horizontal axis and position on both sides of the injection site on the vertical axis. Warm colors show depolarization, cool colors show hyperpolarization, and the color scale starts at ±10 mV and expands symmetrically for larger responses. Guides follow the playback cursor and selected probe. The model code remains identical. The source revision is `bfacd57040d13e340890ec6efe4eeffb44975234`.
- Checked signed color mapping, bilateral symmetry, cursor updates, probe placement, and narrow layout. The standalone and public copies use identical scripts.
- Published in `fe970b8ba9655e57e10e82a24c599fa7f26ddfea`. Pages run `44105038802` succeeded. The live catalogue and exact simulator bytes were verified.
- Published Additional NSCI 351 Simulators in Blackboard directly after the two existing simulator links. It is visible to students and contains seven additional verified URLs.

## 2026-11-09 William & Mary Applied Science profile review

- Reviewed the live Applied Science faculty profile against the current public research and teaching pages, CV, and course information. Prepared a Word proposal outside the repository with replacement copy and editor notes. It leads with the NSF-supported SynGAP/PSD-95 project and updates the course reference to NSCI 351 and the current materials.
- The October mini CV treats Associate Chair as a past role, while the department profile and faculty roster still list it. Confirm the title, public phone, and office before a university website edit. The proposal was rendered and reviewed as two pages. No live website content was changed or submitted.

## 2026-11-19 NSF feature on the homepage

- Published the requested William & Mary NSF research article link as a short Research news paragraph after the lab overview in `_pages/about.md`. No other public files changed.
- Source commit `b9f8d60bf33c6658ab1e94b644399e5513de95e1`; [Pages run 44578726773](https://github.com/gregconradismith/gregconradismith.github.io/actions/runs/44578726773) succeeded and the live homepage was verified against the exact target URL. No blockers.

## 2026-12-05 Course blog links

- Updated the Computational Neuroscience and Science & Authority links in `_pages/teaching.md` to their live public GitHub Pages blogs: `/computational-neuroscience-blog/` and `/science-and-authority-blog/`. Updated the same two URL literals in the historical importer without rerunning it.
- Teaching commit `283f705` passed Pages run `47532144171`. Chrome followed both live links and verified the expected course URLs/titles. No local Jekyll build for these link-only changes.
- Greg explicitly approved all three prepared CV link corrections. The private CV publishing workflow `47548490580` succeeded and published the stable full/mini PDFs in `e2962db`. The dated CV's hyperlink-only correction was published in `2ed3d96` and preserved by the later update.
- Pages run `47548612621` succeeded. All three live PDFs returned HTTP 200 and matched their published Git blobs; page counts remain 27/4/26. Each contains both new course targets and neither old target. The dated copy retains identical text, metadata and rendering; live SHA-256 `3f09383d10d78493bf8cb67270a4e91dd054dd3679c08f70f941cabef16311cf`.
- Neuroscience, Applied Science/CDSP and CAMS faculty profiles, plus the 2023 W&M News feature, need CMS editor corrections. The News article's expired custom domain now redirects to unrelated gambling content. Exact pages/current targets/replacements are in `.codex/course-link-audit.md`. No editor access is available here. CV publication is complete; university edits remain pending.


## 2026-12-07 Ideation biomathematics article on Teaching

- Added Joseph McClain's "Almost Like Magic" (Ideation, Fall 2011, pp. 6-9) at the bottom of `_pages/teaching.md`, immediately below CSHL, as requested. Includes a short description, the supplied PDF at `/files/ideation-2011-almost-like-magic.pdf`, and the verified W&M full-issue URL `https://media.wm.edu/content/wm/ideation/2011-fall-ideation.pdf#page=6`. No standalone HTML version was found.
- The supplied five-page PDF (cover plus article pages 6-9) was copied without modification and visually reviewed. SHA-256: `324f295eb16521ec4ed0984bada7db0e3bf3ab8af7ec3490a788e4b9df74bdcc`. The official online issue was downloaded successfully and matching article text checked. Source placement/link checks and `git diff --check` passed; no local Jekyll build for this text/link addition, per existing instruction.
- Published source/PDF in `ff5aafced3451de541bc7114df1900e86c8942af`. GitHub Pages run `47900448244` completed its build, status-report, and deployment jobs successfully. The overall run retains the inconsistent conclusion `startup_failure`, although its build, status-report, and deploy jobs all completed successfully without a retry. Rechecked after Greg shared the workflow notification: the article remains visible below CSHL, and the live PDF still matches the published SHA-256. No cause for the inconsistent run-level conclusion has been established. Live HTML verified the article below CSHL and both link targets; the public PDF returned HTTP 200 and matched the reviewed local file byte for byte. Existing unrelated handoff edits were preserved and excluded from the publication commit. Historical WordPress importer was not rerun.


## 2026-12-07 Explicit Pages workflow and deployment status

- Greg requested a fix for the misleading failure notification. The old run `47900448244` still has run-level `startup_failure` despite successful build/report/deploy jobs; no editable repository workflow existed because Pages used the GitHub-managed `dynamic/pages/pages-build-deployment` workflow. The underlying GitHub inconsistency was not diagnosed as a Jekyll/source error.
- Published `.github/workflows/pages.yml` and README publishing instructions in `be8ff6b94b4b24aebbf9615dadcaade86b02465d`. Switched the repository Pages `build_type` from `legacy` to `workflow` using the API. Keep Pages configured for GitHub Actions. The workflow runs on main pushes and manual dispatch, serializes deployments without cancelling an active one, uses read-only build permissions and deploy-only Pages/OIDC write permissions, and pins verified official action commits.
- Retained the exact former Jekyll builder container (`ghcr.io/actions/jekyll-build-pages:v1.0.13`) and existing site configuration, Gemfile, content, and github-pages environment branch policies. Deployment requires a successful build; no errors are suppressed. No local Jekyll build was run, per standing instruction.
- Verification: actionlint v1.7.12 (download checksum verified) and `git diff --check` passed. New run `47913164309` finished with overall `success`, build `success`, and deploy `success`. Only this explicit push workflow ran for the commit; no duplicate legacy run. Pages API confirms `build_type=workflow` and `status=built`.
- Live homepage and Teaching page returned HTTP 200, with identical parsed visible text and link targets before/after migration. The Ideation article remains below CSHL, and the live PDF is byte-identical to its prior deployment and repository copy. Existing Node-20-action/Gemfile compatibility warnings are nonfatal and unrelated; the successful run retains them. Existing unrelated local handoff edits were preserved. No outstanding deployment work or blockers; the earlier failed historical run remains in history.


## 2026-12-08 Science & Authority repository and Pages URLs

- GitHub repositories are now `apsc453-science-and-authority-blog` (public) and `apsc453-science-and-authority-private` (private); both local origins use the new remotes. The local clone folders retain their previously specified names under `~/Git/`.
- The public site now uses `https://gregconradismith.github.io/apsc453-science-and-authority-blog/`. The former project Pages path returns HTTP 404; the renamed home page, readings page, Medawar/Goodstein Connection, and `.nojekyll` return HTTP 200. GitHub Actions build, site check, and deployment passed in run 48127531497.
- Updated `_pages/teaching.md` and its historical importer URL to the renamed public site. The academic website publishes through its existing GitHub Pages Actions workflow.


## 2026-12-09 Current Cellular Biophysics course link

- Updated the current Cellular Biophysics and Modeling course entry in `_pages/teaching.md` and its matching import-template literal in `scripts/import_wordpress_content.js` to `https://gregconradismith.github.io/nsci-apsc351-cellular-biophysics-and-modeling-blog/`, following Greg's final course-repository prefix `nsci-apsc351-`. The separate evergreen site and its historical/simulator references are preserved; no private repository link was added.
- Neither old private course-repository name occurs in the academic site's current source, so there was no private source URL to replace. Current page, data, include, layout, Sass, assets, configuration and overview sources contain no other applicable CBM course URL. Existing unrelated handoff edits were preserved verbatim before this appended note.
- Scope checks verify exactly one current course-link substitution per source file against HEAD, with all other source bytes preserved. Import-template JavaScript syntax and `git diff --check` passed. No local Jekyll build or importer regeneration was run for this link-only change, following the existing instruction. Commit/push and successful Pages/live Teaching-page verification remain with the integrating task.


## 2026-12-09 Retired Cellular Biophysics course-link compatibility

- The renamed course site is `/nsci-apsc351-cellular-biophysics-and-modeling-blog/`. The original `/cellular-biophysics-and-modeling-blog[/...]` addresses can remain in already-sent messages. Anonymous checks showed that those missing project paths receive this academic site's custom 404.
- Added a client redirect in `_pages/404.md` gated to the exact old prefix or that prefix followed by `/`. It retains the complete suffix, query and fragment and targets the current course site. Generic unknown paths, lookalikes, the evergreen course site and new course paths keep their existing behavior; no compatibility repository or access grant is created. The initial HTTP response remains 404 until JavaScript redirects.
- `node scripts/check_legacy_course_redirect.cjs` checks the actual inline script across normal, boundary, encoded, query/hash, same-host and no-loop cases. The existing Pages build now runs this check before Jekyll/deployment. No local Jekyll invocation: the existing standing instruction and absent local Jekyll gem leave full rendering to the production Pages build.
- Publish only these source/test/workflow changes and this handoff addition. Existing unrelated dirty handoff work remains local and must not enter the scoped publication. Require exact-head Pages success and matching deployed 404 script; final browser confirmation and the private instructor receipt retain publication evidence.
