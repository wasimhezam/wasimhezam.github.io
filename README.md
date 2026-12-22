# Wasim Hezam — Academic Website

Personal academic website of **Wasim Hezam**, Assistant Lecturer in Computer Science & AI, Department of Computer Science, Taiz University.

**Live site:** https://wasimhezam.github.io

![Website preview](social-card.png)

## What's here

- `index.html` — homepage: About, Research Vision, Research, Publications & Presentations, Projects, Education, Experience, Teaching, Awards, Conferences & Workshops, Core Skills, and Contact
- `research/pd-xai-voice-diagnostics/` — case study (v1.1.0) on leakage audits, cross-dataset shift, gender ablation, Adebayo sanity checks, and explainable AI reliability for Parkinson's voice diagnostics, with web-sized figures (`fig1`, `fig3`, `fig4`, `fig5`, `fig6`)
- `research-statement.html` / `research-statement.pdf` — research statement (web and 2-page PDF)
- `cv/Wasim_Hezam_CV.pdf` — curriculum vitae (PDF); `cv/Wasim_Hezam_CV.html` is its editable source
- `style.css` — shared styling, responsive rules, and automatic dark mode
- `404.html` — custom not-found page
- `under-construction.html` — temporary maintenance / under-construction page matching the main site design (`noindex`)
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — search-engine and browser metadata
- `favicon.png`, `apple-touch-icon.png`, `avatar.png`, `headshot.jpg`, `social-card.png` — icons, portrait, and link-preview image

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
- **Temporary maintenance mode:** back up `index.html` (e.g., `mv index.html index.live.html`) and copy `under-construction.html` to `index.html` (`cp under-construction.html index.html`). Restore `index.live.html` to `index.html` when ready.

## Notes

- No frameworks, build tools, analytics, or tracking.
- Contact: wasimhezam@gmail.com

## License

- **HTML and CSS source code:** [MIT License](LICENSE) — you may reuse the markup, styling, and layout code.
- **Personal, academic, and branding content:** all rights reserved — see [LICENSE-CONTENT](LICENSE-CONTENT). This covers the CV, research statement, case study text and figures, publications, headshot, emblem/images, name, affiliation, and contact details. If you reuse the code, remove or replace this content.

© 2026 Wasim Hezam.
