# Nguyen Huu Diep — personal portfolio

A buildless, bilingual portfolio using HTML5, CSS3 and vanilla JavaScript. English is the default; the visitor's language choice is remembered locally. No backend, package installation, external fonts, analytics, paid dependencies or required build step.

## Preview

Open `index.html` directly in a modern browser. Alternatively, from the site folder run `python -m http.server 4173` using Python 3, then open <http://localhost:4173/>. Python is only an optional preview server, not a site dependency.

## Files

- `index.html`: complete English/Vietnamese content, structured data and SEO metadata.
- `css/styles.css`: responsive dark theme, focus states, reduced motion and print styles.
- `js/main.js`: language switching, project filtering and accessible mobile navigation.
- `assets/images/`: locally stored official project screenshots and social sharing card.
- `assets/cv/`: reviewed public English/Vietnamese CV PDFs.
- `assets/favicon.svg`: original favicon.
- `assets/ASSET-SOURCES.md`: public image provenance.
- `.nojekyll`: GitHub Pages static serving.
- `.gitignore`: excludes original private CV PDFs.

## Deploy to GitHub Pages

1. Use the GitHub repository `huudiep207/huudiep.github.io` for the configured address `https://huudiep207.github.io/huudiep.github.io/`.
2. Stage only the public website files. From the repository folder:

   ```sh
   git add index.html css js assets README.md QA.md .nojekyll .gitignore
   git diff --cached --stat
   git commit -m "Build bilingual game development portfolio"
   git push origin main
   ```

   Use your actual branch if it differs from `main`. Check your remote with `git remote -v` first. No commit, push or deployment was performed during implementation.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. Wait for the Pages deployment to finish, then visit `https://huudiep207.github.io/huudiep.github.io/`. Enable HTTPS when available.
5. If deploying at a different address, update the canonical URL, `og:url`, `og:image`, Twitter image and JSON-LD URL in `index.html`. Runtime asset URLs are relative and support project subpaths.

Do not add the original root-level CV PDFs, which include phone number and birth date. `.gitignore` does not protect files already tracked in Git; inspect staged files before pushing. The supplied originals were untracked when reviewed and remain untouched. The ZIP deliverable includes public website files only.

## Content and privacy review

- Employment, dates, education, project roles and store URLs come from the supplied English and Vietnamese 2026 CVs. Only three named projects were present.
- The 7-year C++ and 4-year Unity figures come from the owner's explicit brief; years may overlap.
- 100M+ is collective product reach, never a claim about one game or the sum of just these three titles.
- Each featured project has a 10M+ Google Play download badge, supported by the owner's store screenshots and matched official listing URLs, reviewed 1 December 2026. Store totals can change.
- Primary Game Designer responsibility began in 2025; earlier contributions were level testing, difficulty evaluation and game-feel refinement.
- The unconfirmed Top 10 ranking is omitted as an achievement. No revenue, FPS improvement, retention uplift, engine-per-project assignment or security employment is invented.
- Applied AI and Mobile Security Research are clearly labeled learning interests.
- Public contact is limited to the professional email from the CV and city/country. Phone and birth date are absent from the public PDFs and website. No private code, accounts or source game assets are included.
- Public PDFs are reconstructed text editions, not overlays covering private text. Both were rendered and reviewed; their extracted text was checked for excluded details.
- Official store screenshots replaced the initial labeled placeholders. Attribution and source URLs are recorded in `assets/ASSET-SOURCES.md`.

## Editing

Content is static HTML: edit both adjacent `lang="en"` and `lang="vi"` spans. Update translated page metadata in `js/main.js` as needed. Do not put HTML from untrusted input into the page. To add a project, follow an existing `article.project-card`, provide a unique verified store link and use `data-category="sole"` or `"team"`.

The contact link opens a mail application; there is no nonfunctional form. Project details use native `details`/`summary`. Without JavaScript, English content, navigation, all projects, details, store links and CV downloads remain available. Language and filter buttons require JavaScript.

Refresh with Ctrl+F5 after editing local files. If a browser remembers Vietnamese, select EN to restore English. No service worker or persistent asset cache is installed.

## Validation

See `QA.md` for the verification performed. Current Chrome/Edge are tested; Safari and Firefox were not available for runtime testing. No external accessibility certification or live GitHub Pages deployment is claimed.
