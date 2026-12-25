# Wasim Hezam — Academic Website

Personal academic website of **Wasim Hezam**, Assistant Lecturer in Computer Science & AI, Department of Computer Science, Taiz University.

**Live site:** https://wasimhezam.github.io

![Website preview](social-card-dark.png)

## What's here

- `index.html` — homepage: About, Research Vision, Research, Publications (including research software), Projects, Education, Experience, Teaching, Awards, Conferences & Workshops, Core Skills, and Contact
- `research/pd-xai-voice-diagnostics/` — case study (v1.1.0) on leakage audits, cross-dataset shift, gender ablation, Adebayo sanity checks, and explainable AI reliability for Parkinson's voice diagnostics, with web-sized figures (`fig1`, `fig3`, `fig4`, `fig5`, `fig6`)
- `research/hearguard/` — case study (v1.0.0) for HearGuard, a pre-registered in-silico adversarial-robustness audit and runtime guard for EEG auditory-attention neurosteering; includes web-sized figures (`fig1_threat_model`, `fig2_results`, `replay_timeline`) in PNG and WebP, plus the Zenodo DOI `10.5281/zenodo.25556960`
- `research-statement.html` / `research-statement.pdf` — research statement (web and 2-page PDF)
- `cv/Wasim_Hezam_CV.pdf` — curriculum vitae (PDF); `cv/Wasim_Hezam_CV.html` is its editable source
- `style.css` — shared styling, Dark-default + Light theme tokens, custom logo cursor, loading ring animations, responsive rules, and print mode
- `site.js` — Dark/Light theme switcher (`localStorage`), logo cursor controller, loading-circle state handler, and scroll-spy navigation
- `404.html` — custom not-found page
- `maintenance.html` — temporary site maintenance page matching the main site design (`noindex`)
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — search-engine and browser metadata
- `favicon.png`, `favicon-dark.png`, `apple-touch-icon.png`, `apple-touch-icon-dark.png`, `avatar.png`, `avatar-light.png`, `headshot.jpg`, `headshot.png`, `social-card.png`, `social-card-dark.png`, `social-card-case-study.png`, `social-card-statement.png`, `social-card-hearguard.png` — Light/Dark monochrome emblem variants, portrait (`headshot.png` adaptive cutout), and link-preview images
- `CITATION.cff` — citation metadata for the site (includes author ORCID and EEG/neurosteering keywords)

## Local preview

Plain HTML and CSS — no build step or dependencies.

```bash
python3 -m http.server 8000
# open http://127.0.0.1:8000/
```

## Updating the site

- **CV:** replace `cv/Wasim_Hezam_CV.pdf` and update `cv/Wasim_Hezam_CV.html` so the editable source stays in sync. If you edit the HTML, regenerate the PDF from it.
- **Research statement:** edit `research-statement.html` and regenerate `research-statement.pdf`.
- **Publications and research:** edit the relevant sections in `index.html`; update the case study page and research statement when needed.
- **Deploy:** push to `main`; GitHub Pages publishes automatically.
- **Temporary maintenance mode:** back up `index.html` (e.g., `mv index.html index.live.html`) and copy `maintenance.html` to `index.html` (`cp maintenance.html index.html`). Restore `index.live.html` to `index.html` when ready.

## Notes

- No frameworks, build tools, analytics, or tracking.
- Contact: wasimhezam@gmail.com

## License

- **HTML and CSS source code:** [MIT License](LICENSE) — you may reuse the markup, styling, and layout code.
- **Personal, academic, and branding content:** all rights reserved — see [LICENSE-CONTENT](LICENSE-CONTENT). This covers the CV, research statement, case study text and figures, publications, headshot, emblem/images, name, affiliation, and contact details. If you reuse the code, remove or replace this content.

© 2026 Wasim Hezam.
