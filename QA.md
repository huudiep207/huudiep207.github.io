# Verification report

Tested locally on 1 December 2026 using headless Chrome through Playwright, served over HTTP.

- English and Vietnamese at viewport widths 320, 390, 768, 1024 and 1440 pixels: no horizontal page overflow.
- Desktop and mobile screenshots visually reviewed.
- English default, Vietnamese switch, persisted preference and blocked-localStorage fallback: passed.
- All / Sole developer / Team contribution filters: 3 / 2 / 1 projects respectively.
- Native project detail disclosure: passed.
- Mobile menu opens, closes on navigation and closes with Escape, returning keyboard focus: passed.
- Reduced-motion preference disables hero animation: passed.
- All local anchor targets, assets referenced by links and downloadable CV URLs: passed.
- CV download behavior: passed.
- Without JavaScript: English content, navigation and all three projects remain available; no mobile overflow.
- JavaScript syntax validation: passed.
- Browser console/page errors and local HTTP errors: none during tested flows.
- All three Google Play links returned HTTP 200. They match the PDF annotation URLs and owner-supplied store screenshots.
- Public PDFs: three pages per language; all six rendered pages reviewed. Phone, birth date and unverified Top 10 text absent from extracted public PDF content.

Scope: responsive layout and primary interactions, not a formal WCAG audit. GitHub Pages publishing, email delivery, Safari and Firefox were not tested. Email uses a standard mailto link and depends on the visitor's configured mail client.
