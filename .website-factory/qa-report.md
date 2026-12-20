# QA report — AVN Interiors website

- Date: 2026-12-20
- Build: `npx next build` — passed (26 static routes generated: home, studio, projects, 15 project pages, process, contact, features, 3 service pages, 404).
- Local URL: http://127.0.0.1:3000 (Next.js production server)
- Production: https://avn-interiors-website.vercel.app
- Source: https://github.com/harshadmaneai-dotcom/avn-interiors-website

## Automated browser checks (Playwright, Chromium) — 39/39 passed

Script: `.website-factory/tools/qa.mjs`

| Area | Result |
|---|---|
| Internal links (13 routes discovered from the home page) | PASS — all HTTP 200 |
| Unknown route | PASS — HTTP 404 |
| 11 routes × 2 viewports (1440×900, 390×844): console errors, page errors, broken images, horizontal overflow, H1 present | PASS — 0 errors, 0 broken images, 0 overflow |
| Hero slider auto-advances (4s) | PASS — Tranquility → H House |
| Menu opens; Escape closes | PASS |
| Process step tabs switch panels, progress bar updates | PASS — step 05 panel, bar 50% |
| FAQ accordion opens | PASS |
| Numbers count-up animation | PASS |
| Project filter panel + Residential / Workplace / All filters | PASS — 15 / 14 / 1 / 15 cards |
| Project gallery lightbox opens; Escape closes | PASS |
| Contact form: name validation; WhatsApp + email handoff built | PASS — wa.me link with +91 98196 90329 |
| Mobile menu opens, navigates to /projects and closes | PASS |

## Visual comparison against the design reference (thedesigninteriors.com)

Tool: `website-recreation` workflow (`visual-audit`, iteration 2). Full report: `.website-recreation/reports/completion-report.md`, dashboard: `.website-recreation/reports/visual-comparison.html`.

- Viewports validated: 1440×900, 768×1024, 390×844.
- Average effective pixel match: 67.3% (raw 69.1%); average SSIM 0.676. **Not at the 99.5% pixel target.**
- Reason: the comparison is made against the reference site's own copy and photography. AVN Interiors has different text and different photographs by design ("Exact Reference" design, replaced business content). This lowers pixel scores on every text and image area and changes page height (AVN home shows 15 project cards vs 12 on the reference; the hero photos and CTA photo differ).
- Sections without business content score close to the reference: intro statement 99.8% (1440), FAQ 99.0%, numbers 98.1–99.1%, process 96.7–98.0%, proof 96.8–97.1%, awards ticker 96.2–96.7%, footer 90–91% (removed extra footer line after iteration 1).
- Remaining gaps are expected content/photo differences (hero 35–43%, selected work 30–35%, CTA band 13–18% due to a different photograph).
- Runtime checks: 30/33 passed. The 3 flagged items are expected: reference headings absent (our content is AVN's) and section geometry differs because of the card count and content length.
- Fonts: Fraunces and Inter load (6 font faces, 0 failed) in the browser run; the audit report lists Fraunces as "not available" in its static font-family check — the rendered screenshots show Fraunces correctly.

## Business accuracy

- Names, locations, areas and years of all 15 projects come from avninteriors.com project pages.
- Studio address, phone, emails, Instagram and Pinterest come from the contact page and footer.
- Founder details, team names and roles, awards and testimonial come from the About page.
- No Google rating, review count, sq ft total, GSTIN or client count is claimed (not published by AVN).
- Copy marked as studio-written in `.website-factory/evidence.json` (process steps, FAQ, project descriptions) needs owner review.

## Accessibility and SEO notes

- Semantic landmarks, alt text on content images, focus-visible outline from the reference stylesheet, aria labels on controls, details/summary FAQ.
- No automated axe/Lighthouse audit was installed or run; a manual accessibility audit is recommended before launch.
- `sitemap.xml`, `robots.txt` and JSON-LD are left for launch when the final domain is confirmed.

## Item 1 (open) — Contact form delivery

The form has no server endpoint. On submit it validates the fields and prepares a WhatsApp or email message for the visitor to send. If the client wants emails delivered automatically, connect a form service or an API route.
