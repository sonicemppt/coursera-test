# Overseas Ads OS demo

A static GitHub Pages demo for an overseas ecommerce advertising platform. The prototype is intentionally lightweight: HTML, CSS, and vanilla JavaScript only, with no build step required.

## What is implemented

- Responsive Chinese landing page for an overseas ecommerce ad operations platform.
- Hero section with channel badges, product positioning, and a mock growth dashboard.
- Feature cards covering multi-market campaign orchestration, budget optimization, and creative testing.
- Four-step implementation roadmap for turning the static demo into a SaaS product.
- Interactive budget calculator powered by vanilla JavaScript.
- Launch plan generator for campaign naming, channel budget allocation, and go-live checklists.
- Rules-engine MVP that filters campaign optimization recommendations by action type.
- Dynamic campaign reporting table with KPI rollups and CSV export.
- Zero-dependency SVG preview plus a local Chrome/Chromium screenshot helper.
- Separated static assets in `site/assets/styles.css` and `site/assets/app.js` so the prototype is easier to maintain.

## Project structure

```text
site/
├── index.html                    # Page structure and content
└── assets/
    ├── styles.css                # Visual system and responsive layout styles
    ├── app.js                    # Budget calculator, rules engine, report rendering, and CSV export
    └── previews/homepage.svg     # Browser-free visual preview artifact

scripts/
└── capture-preview.mjs           # Uses local Chrome/Chromium to capture a PNG screenshot
```

## How to preview locally

From the repository root, run:

```bash
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>.

## Visual preview and screenshots

A browser-free SVG preview is available at `site/assets/previews/homepage.svg`. This is useful in restricted containers where Chromium/Chrome cannot be installed.

If Chrome or Chromium is available locally, generate a real PNG screenshot with:

```bash
node scripts/capture-preview.mjs
```

The screenshot is written to `site/assets/previews/homepage.png` by default. If your browser is installed in a non-standard location, pass it with `CHROME_BIN`:

```bash
CHROME_BIN=/path/to/chrome node scripts/capture-preview.mjs
```

## Suggested next steps

1. Split the static page into framework components if the project grows, for example React or Vue.
2. Add authentication and organization/account management.
3. Model core entities: campaigns, ad groups, creatives, costs, orders, and attribution events.
4. Integrate reporting APIs from Meta, Google, TikTok, and Amazon before enabling write-side campaign automation.
5. Replace the demo playbook and campaign data in `site/assets/app.js` with API-backed metrics and saved media plans.
6. Expand the rules engine with budget migration, creative rotation, approvals, and campaign stop-loss actions.
