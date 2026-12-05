# Academic course-link audit

Checked December 5, 2026.

## Correct public destinations

- Science & Authority: https://gregconradismith.github.io/science-and-authority-blog/
- Computational Neuroscience: https://gregconradismith.github.io/computational-neuroscience-blog/

Both destinations were opened successfully by following the corrected links on the live academic Teaching page.

## Academic website

`_pages/teaching.md` and the corresponding two literals in `scripts/import_wordpress_content.js` were corrected in commit `283f705`. GitHub Pages run `47532144171` succeeded. The importer was not rerun. Existing unrelated handoff edits were preserved locally and excluded from the commit.

The full and mini CVs linked from the homepage/navigation are generated from the private `curriculum-vitae` repository. Their two course URLs were corrected and both PDFs rebuilt and checked (27 and 4 pages). Greg explicitly approved publishing all three prepared CV corrections. Private commit `2a41fd4` was pushed; workflow `47548490580` succeeded and published the two stable PDFs in website commit `e2962db`. GitHub Pages run `47548612621` succeeded. All three live downloads returned HTTP 200; their Git blob hashes match website commit `e2962db`, their page counts remain 27/4/26, and each has both new course targets with neither old target.

The older unlinked dated CV is outside that workflow. A corrected copy at `/tmp/cv-course-links-20261205/Greg_Conradi_Smith_Curriculum_Vitae_2026_links_corrected.pdf` changes only its two hyperlink targets. All 26 pages have identical extracted text, metadata and rendered pixels; only PDF objects 214 and 215 changed. Verification evidence is in `/tmp/cv-course-links-20261205/historical-annotation-verification.json`. The dated copy was published in website commit `2ed3d96`; the later CV publication preserves it. Its live SHA-256 matches the reviewed copy exactly: `3f09383d10d78493bf8cb67270a4e91dd054dd3679c08f70f941cabef16311cf`.

## University pages requiring CMS editors

Replace the two course links on each page with the correct public destinations above. Keep the existing page text.

| Public page | Current Science & Authority target | Current Computational Neuroscience target |
| --- | --- | --- |
| [Neuroscience faculty profile](https://www.wm.edu/as/neuroscience/faculty/smith_g.php) | `https://scienceauthority.wordpress.com/` | `https://apsc450computationalneuroscience.wordpress.com/syllabus/` |
| [Applied Science/CDSP faculty profile](https://cdsp.wm.edu/applied-science/people/conradi-smith-gregory.php) | `https://scienceauthority.wordpress.com/` | `https://apsc450computationalneuroscience.wordpress.com/syllabus/` |
| [CAMS faculty profile](https://www.wm.edu/as/cams/faculty/smith-g.php) | `https://scienceauthority.wordpress.com/` | `https://apsc450computationalneuroscience.wordpress.com/syllabus/` |
| [2023 W&M News feature](https://news.wm.edu/2023/11/16/innovating-research-and-education-wm-professor-and-students-address-issues-of-science-and-society/) | `https://science-authority.com/` | `https://apsc450computationalneuroscience.wordpress.com/` |

The News article's old custom domain now redirects to unrelated gambling content, making that correction a priority. The three faculty profiles are maintained in Cascade and the News article in W&M News's CMS. Their sources are absent from the available repositories, and no authorized editor session was available in Chrome. These university edits remain pending.
