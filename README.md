# Funngro Website Revamp — 2 New SEO-Friendly Pages

Two brand-new, responsive, semantic HTML5 pages built to extend **funngro.com** — verified missing from the live site's `sitemap.xml` (47 URLs) and React Router bundle as of **31 December 2026**.

## What Was Built

| File | Route Slug | Audience | Highlights |
| --- | --- | --- | --- |
| `skill-tracks.html` | `/skill-tracks` | Teens & Students (14–25) | 6 structured skill tracks, category filters, syllabus modals, **interactive monthly UPI Earnings Planner**, 4-tier progression, FAQ accordion + `FAQPage` schema |
| `case-studies.html` | `/case-studies` | Brands & Growth Teams | 6 illustrative benchmark campaign playbooks, objective filters, blueprint modals, **interactive ROI & CPA Estimator** with comparison bars, responsive comparison table, brief intake form + `Service`/`FAQPage` schema |
| `seo-audit-report.md` | — | Reviewers / Submission | Live audit of `https://www.funngro.com/` (crawl, metadata, soft-404s, sitemap gaps, headers, bundle size, prioritized P0–P2 fixes) |

Shared assets:
- `assets/css/styles.css` — mobile-first responsive CSS (matching live Funngro obsidian-emerald tokens & `Instrument Serif` / `Work Sans` / `JetBrains Mono` typography)
- `assets/js/main.js` — zero-dependency JS (mobile drawer, filters, calculators, modals, accordions, form validation, reduced-motion scroll reveals)
- `assets/img/` — optimized hero visuals (`55.8 KB`, `39.2 KB`), OG banner (`45.6 KB`), and SVG favicon
- `index.html`, `sitemap.xml`, `robots.txt`, `vercel.json`, `netlify.toml` — deployment-ready configs with clean URLs & security headers

## Deploying Live (Free, < 2 Minutes)

- **Vercel:** Import this folder/repo (`vercel.json` is pre-configured for `/skill-tracks` and `/case-studies`).
- **Netlify:** Drag and drop this folder into Netlify Drop (`netlify.toml` handles clean routes & headers).
- **GitHub Pages:** Push to a repo and enable Pages on `main` (root). `index.html` automatically redirects to `./skill-tracks.html`.

> **Tip before submitting to social scrapers:** Update `og:image` and `twitter:image` relative paths (`./assets/img/og-funngro.jpg`) to your final absolute `https://<your-domain>/assets/img/og-funngro.jpg` URL, and update `<link rel="canonical">` if hosting on a staging domain instead of `funngro.com`.

## Submission Checklist
- [ ] Deploy live and verify desktop, laptop, tablet, and mobile links.
- [ ] Paste the live URL in the project submission **remark** field.
- [ ] Attach or submit `seo-audit-report.md`.
- [ ] Follow Funngro on Instagram: https://www.instagram.com/funngro/
