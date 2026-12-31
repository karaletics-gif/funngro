# Funngro Website SEO Audit Report

**Target Website:** `https://www.funngro.com/`  
**Legal Entity:** Wishbanc Technologies Private Limited (Mumbai, Maharashtra 400060)  
**Audit Date:** 31 December 2026  
**Prepared Alongside:** 2 New Revamp Pages — `/skill-tracks` (`skill-tracks.html`) & `/case-studies` (`case-studies.html`)

---

## 1. Executive Summary

Funngro's live site demonstrates strong **brand positioning**, **visual identity** (dark obsidian-emerald design system with `Instrument Serif`, `Work Sans`, and `JetBrains Mono`), and **well-crafted per-route `<head>` metadata injection** (`<title>`, `<meta description>`, canonical, Open Graph, Twitter Card, and JSON-LD `Organization` + `BreadcrumbList` schemas).

However, crawling the live production site, `robots.txt`, `sitemap.xml` (47 URLs), HTTP headers, and compiled SPA bundle (`index--7gN_X_s.js`, `611 KB` uncompressed JS + `86 KB` CSS) surfaced **five high-impact SEO gaps**:

1. **Client-Side Rendering (Empty HTML Body):** Every sampled route delivers an empty `<div id="root"></div>` in the raw HTML response — zero `<h1>`, `<h2>`, body copy, `<img>`, or internal `<a>` tags exist until JavaScript executes.
2. **Soft-404 & Legacy Redirect Leaks:** Unknown URLs (e.g., `/pricing`, `/calculator`, `/case-studies`, `/skill-tracks`) **and** legacy routes (`/teen`, `/company`, `/parent`, `/parents`, `/privacy`, `/terms`, `/trust-safety`, `/refund-policy`) return **`HTTP 200`** with the homepage HTML shell (`4,974 bytes`) and homepage canonical (`https://www.funngro.com/`) instead of true `HTTP 404` or `HTTP 301` redirects.
3. **Sitemap Coverage Gaps:** 11 blog routes present in the React Router bundle (plus `/refund-policy`) are absent from `sitemap.xml`.
4. **Social Profile Handle Mismatch:** The homepage JSON-LD `Organization.sameAs` lists `https://www.instagram.com/fun.n.gro`, whereas official project brief materials link to `https://www.instagram.com/funngro/` — splitting entity trust signals.
5. **Missing Security & Performance Headers:** The site enforces HSTS, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`, but omits `Content-Security-Policy`, `X-Frame-Options` / `frame-ancestors`, and `Permissions-Policy`.

---

## 2. Site Inventory & Verification of New Pages

A full scan of `sitemap.xml` (47 URLs) and the production router bundle confirmed these **existing canonical pages**:

| Section | Live Canonical URLs | Legacy / Alias Routes (JS-only redirect) |
| --- | --- | --- |
| Core / Youth | `/`, `/earn`, `/arcade`, `/shelancer`, `/stories` (+16 story pages) | `/teen`, `/teenlancer`, `/teenlancer-app`, `/earn-online`, `/how-it-works`, `/she-lancer` |
| B2B / Brands | `/for-brands` | `/company`, `/companies`, `/company-tasks` |
| Trust & Company | `/about`, `/trust`, `/faq`, `/contact`, `/press`, `/careers` | `/team`, `/wishbanc`, `/parent`, `/parents`, `/trust-safety`, `/trust-and-safety`, `/contact-us` |
| Content & Legal | `/blog` (+15 sitemap posts), `/privacy-policy`, `/terms-and-conditions`, `/deleterequest` | `/privacy`, `/terms`, `/refund-policy` |

### Why `/skill-tracks` & `/case-studies` Were Created
Both routes were verified **absent from both `sitemap.xml` and the production React Router bundle** (returning the `4,974 B` homepage soft-404 shell):
- **`/skill-tracks` (`skill-tracks.html`)** fills the youth discovery gap: structured skill tracks (ages 14–25), deliverables, progression tiers, and an interactive UPI Earnings Planner.
- **`/case-studies` (`case-studies.html`)** fills the B2B evaluation gap: filterable benchmark campaign playbooks, interactive CPA/ROI Estimator, agency comparison table, and campaign brief validation.

---

## 3. On-Page SEO Audit (Live Pages Sampled)

| Live Page | Status | Raw HTML Size | `<title>` (Chars) | Meta Desc (Chars) | Canonical | JSON-LD Types | Raw `<h1>` / Body Tags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | 4,974 B | 55 chars ✅ | 159 chars ✅ | Self ✅ | `Organization`, `WebSite` | **0 / Empty `<div id="root">`** ❌ |
| `/earn` | 200 | 4,848 B | 51 chars ✅ | 126 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/for-brands` | 200 | 5,001 B | 57 chars ✅ | 159 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/arcade` | 200 | 4,847 B | 49 chars ✅ | 121 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/shelancer` | 200 | 4,919 B | 52 chars ✅ | 142 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/stories` | 200 | 4,881 B | 54 chars ✅ | 134 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/about` | 200 | 4,897 B | 47 chars ✅ | 145 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/trust` | 200 | 4,840 B | 47 chars ✅ | 126 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/faq` | 200 | 4,889 B | 55 chars ✅ | 137 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/contact` | 200 | 4,875 B | 51 chars ✅ | 131 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/press` | 200 | 4,852 B | 47 chars ✅ | 130 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/careers` | 200 | 4,812 B | 47 chars ✅ | 118 chars ✅ | Self ✅ | `Organization`, `BreadcrumbList` | **0 / Empty** ❌ |
| `/teen` *(legacy)* | 200 | 4,974 B | Homepage dup ⚠️ | Homepage dup ⚠️ | `/` ⚠️ | Homepage dup ⚠️ | **0 / Empty (no HTTP 301)** ❌ |
| `/company` *(legacy)* | 200 | 4,974 B | Homepage dup ⚠️ | Homepage dup ⚠️ | `/` ⚠️ | Homepage dup ⚠️ | **0 / Empty (no HTTP 301)** ❌ |
| `/case-studies` *(missing)* | 200 | 4,974 B | Homepage dup ⚠️ | Homepage dup ⚠️ | `/` ⚠️ | Homepage dup ⚠️ | **Soft-404 (not HTTP 404)** ❌ |

### Notable On-Page Findings
- **Strengths:** Every canonical live page has well-sized titles (47–57 chars), compelling descriptions (118–159 chars), `lang="en-IN"`, `og:locale="en_IN"`, `1200×630` `og:image`, and Twitter `summary_large_image` tags.
- **Keyword Opportunity:** While brand/generic terms (*earn money online*, *remote work*) are covered well, high-intent vertical clusters like *teen skill tracks*, *student freelancing India*, *UGC marketing India*, *Gen-Z campaign CPA*, and *brand case studies* lack dedicated landing pages.
- **Missed Schema Types:** `/faq` does **not** expose `FAQPage` schema in its server-injected HTML (`<!--seo:start-->`), `/earn` lacks `ItemList`/`Course` or `HowTo`-aligned markup, and `/for-brands` lacks `Service` schema.
- **Internal Linking Visibility:** Because `<div id="root"></div>` is empty on initial fetch, crawlers that do not execute JS (including several AI search crawlers and lightweight link checkers) discover **0 internal `<a href>` links** from page HTML and must rely solely on `sitemap.xml`.

---

## 4. Technical SEO Audit

| Check | Status | Live Observation |
| --- | --- | --- |
| **HTTPS & HSTS** | ✅ Pass | Enforces HTTPS with `Strict-Transport-Security: max-age=31536000; includeSubDomains` |
| **`robots.txt`** | ✅ Pass | Returns `200`, blocks `/admin`, `/auth`, `/feedback`, `/preview/`, `/api/`, declares `Sitemap` |
| **`sitemap.xml`** | ⚠️ Partial | Returns `200` (47 valid URLs), **but omits 11 router blog slugs** (e.g., `/blog/state-of-genz-2026`, `/blog/superstars-2026`, `/blog/earn-10k-playbook`, `/blog/sarthak-playbook`) and `/refund-policy` |
| **HTTP Status Codes (404 / 301)** | ❌ Fail | Non-existent URLs return `HTTP 200` soft-404s; legacy `/teen`, `/company`, `/parents`, `/privacy`, `/terms` redirect only client-side |
| **Rendering / Crawlability** | ❌ Fail | Pure CSR SPA — `0` `<h1>`–`<h3>`, `0` semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), `0` `<img>` tags in initial HTML |
| **JS / CSS Payload** | ⚠️ Watch | Single main JS entry (`index--7gN_X_s.js`) is `611 KB` uncompressed + `86 KB` CSS; self-hosted `@fontsource` is a positive paint optimization |
| **Response Time (TTFB)** | ✅ Pass | Live Cloudflare edge HTML responses measured `~270–320 ms` (cached aliases `19–140 ms`) |
| **Cache-Control** | ⚠️ Review | HTML correctly sets `no-cache, must-revalidate, max-age=0` (good for SPA deploys); ensure `/assets/*` hashed bundles stay immutable |
| **Security Headers** | ⚠️ Partial | Has `X-Content-Type-Options: nosniff` & `Referrer-Policy: strict-origin-when-cross-origin`; **missing** `Content-Security-Policy`, `X-Frame-Options`, `Permissions-Policy` |
| **Mobile Viewport** | ✅ Pass | Uses `width=device-width, initial-scale=1.0, viewport-fit=cover` and responsive layout |
| **Core Web Vitals Note** | ℹ️ Info | Lab Lighthouse scores were not executed in headless Chrome (Chrome remote debugging was unavailable in this session); recommendations target LCP, INP, and CLS directly via static HTML, explicit image dimensions, and optimized media sizes (`39–56 KB`). |

### Missing Blog Routes Found in Router Bundle vs. `sitemap.xml`
- `/blog/earn-10k-playbook`
- `/blog/freelance-projects-career-skills`
- `/blog/online-earning-beginner-guide`
- `/blog/personal-branding-young-adults`
- `/blog/sarthak-playbook`
- `/blog/simple-ways-young-adults-earn`
- `/blog/state-of-genz-2026`
- `/blog/superstars-2026`
- `/blog/the-importance-of-early-work-experience-for-teens-jumpstart-your-career-now`
- `/blog/unleashing-freelancing-success-key-strategies-for-finding-and-securing-clients`
- `/blog/what-are-student-loans`

*(Verify whether each is an intentional redirect or live article; if live, add to `sitemap.xml`; if deprecated, configure server-side `HTTP 301` redirects.)*

---

## 5. Prioritized Actionable Recommendations

### P0 — Critical (Do First)
1. **Add SSR / SSG Prerendering for All Marketing Routes:** Pre-render real HTML body content (semantic `<header>`, `<main>`, `<h1>`, `<h2>`, copy, internal links, and images) at build time so search engines and AI crawlers index full content without waiting for JS hydration.
2. **Replace SPA Soft-404s with Real HTTP `301` & `404` Status Codes:** Configure Cloudflare/edge rules to return `301` from `/teen` → `/earn`, `/company` → `/for-brands`, `/parents` → `/trust`, `/privacy` → `/privacy-policy`, `/terms` → `/terms-and-conditions`, and genuine `404` for unknown routes.

### P1 — High Impact
3. **Sync `sitemap.xml` with Router Routes:** Audit the 11 un-indexed `/blog/*` slugs and either add live canonicals to `sitemap.xml` or issue `301` redirects.
4. **Reconcile Instagram `sameAs` Entity Signal:** Confirm the single canonical handle (`@fun.n.gro` vs `@funngro`) and align JSON-LD `sameAs`, footer links, and external campaign briefs.
5. **Expand Structured Data:** Inject `FAQPage` on `/faq`, `Service` on `/for-brands` & `/case-studies`, and `ItemList` on `/skill-tracks` & `/arcade`.
6. **Split Heavy JS Bundle:** Code-split route chunks and lazy-load secondary libraries out of the `611 KB` entry bundle to improve mobile **INP** and parse time on mid-range Android devices.

### P2 — Hygiene & Hardening
7. **Add Missing Security Headers:** Deploy `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`), `Permissions-Policy`, and a tested `Content-Security-Policy`.
8. **Publish High-Intent Missing Landing Pages:** Launch `/skill-tracks` and `/case-studies` to capture non-branded search intent for *teen freelancing skills*, *student income calculator*, *UGC marketing India*, and *Gen-Z campaign ROI*.

---

## 6. Improvements Implemented in This 2-Page Prototype

| Best Practice | Implementation in `skill-tracks.html` & `case-studies.html` |
| --- | --- |
| **Pre-rendered Semantic HTML5** | Full `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, single `<h1>` per page, clean `<h2>`→`<h3>` hierarchy — 100% readable with JS disabled |
| **Complete Meta & Social Tags** | Unique keyword-aligned `<title>` (52–53 chars), `<meta description>` (154 chars), canonical, `en_IN` OG tags, `1200×630` optimized `og:image`, Twitter Card |
| **Rich JSON-LD Schema** | `Organization`, `WebPage`, `BreadcrumbList`, `FAQPage` (both pages), `ItemList` (`skill-tracks.html`), and `Service` (`case-studies.html`) |
| **Core Web Vitals & Media** | Hero JPEGs compressed **89–91%** (`55.8 KB` and `39.2 KB`, exact `960×600` aspect ratio), explicit `width`/`height` for `0.00 CLS`, `fetchpriority="high"` on LCP hero, zero-dependency vanilla JS (`defer`) |
| **Accessibility (WCAG AA)** | Skip link, focus-visible rings, keyboard-accessible mobile drawer & modals, `aria-expanded`, `aria-pressed`, `aria-live="polite"`, `prefers-reduced-motion`, ≥44px touch targets, tuned `--muted` contrast (`≥5.1:1`) |
| **Full Responsive Design** | Mobile (`320–639px` stacked cards + drawer), Tablet (`640–1023px` 2-col grids), Laptop (`1024–1279px` trimmed nav + 3-col grids), Desktop (`1280px+` full nav + spacious `1280px` container) |
| **Deployment Hardening** | Included `sitemap.xml`, `robots.txt`, `vercel.json`, and `netlify.toml` with clean URLs, immutable asset caching, and security headers |
