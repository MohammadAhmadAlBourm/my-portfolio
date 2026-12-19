# Website audit (Phase 1)

Audited 19 December 2026 against commit `b0472e1`, the live GitHub Pages site, the brand kit and the API source.

## Existing architecture

| Area | What was there |
|---|---|
| Pages | One page, `index.html` (62 KB): hero, services, projects, about, skills, experience, contact, footer |
| CSS | 15 files linked in no dependency order. `animations.css` and `components.css` were empty |
| JavaScript | 6 files. `animations.js`, `navigation.js` and `utils.js` were empty and never loaded |
| Third party | Bootstrap 5.3 CSS and JS, Font Awesome, SweetAlert2 (unpinned, no integrity hash), Google Fonts, one hot-linked Unsplash photo |
| Hosting | GitHub Pages at `/my-portfolio/` |
| API | `https://api-mohammadbourm.runasp.net/api`: `POST /contact-us` and `POST /subscribe` |

## Existing functionality

| Feature | Finding |
|---|---|
| Contact form | Real submission, but **incompatible with the current API source**. Details below |
| Newsletter form | Real submission. Contract still matches |
| WhatsApp, email, LinkedIn, GitHub, X links | Work |
| CV download | Works. Two CVs exist and one is out of date |
| Mobile menu, back to top | Work, through Bootstrap |

### Contact form mismatches with `SubmitContactForm.cs` and `Program.cs`

1. The form sent `name`. The API requires `firstName` and `lastName`, so it would reject every message.
2. The form sent `X-CSRF-Token` and `X-Requested-With`. The API's CORS policy does not allow either header, so the browser would block the request before it left.
3. The form allowed 5,000 characters. The API stops at 4,000.
4. The form required a phone number. The API treats it as optional.
5. Every input was silently stripped of `<`, `>` and text such as `on…=`, which can corrupt a legitimate technical message.
6. The "CSRF token" was generated and checked only in the browser, so it protected nothing.

## Design problems

- Purple-blue gradients, floating bubbles, rounded cards and pill tags. None of it relates to the Midnight and Copper brand, and the logo did not appear at all.
- Six projects shared one stock photo. Nothing distinguished the flagship platform from a minor site.
- Every section used the same centred pill, heading and card grid, so nothing had priority.
- The page was 402 px wide on a 390 px screen, so it scrolled sideways on phones.
- The floating WhatsApp button covered content on mobile.

## Content problems

| Content | Problem | Action |
|---|---|---|
| "Award-winning" (meta description) | No award is evidenced anywhere | Removed |
| "99% client satisfaction" | No source | Removed |
| "15+ projects delivered" | No source | Removed |
| Ridge Tech start date "Jan 2020" | Both CVs say June 2020 | Corrected to June 2020 |
| "Arabic International University" in the CVs | The site says "Arab International University" | Kept the site's version. The CV needs correcting |
| Flutter and mobile services | Not in either CV, the new brief or the skills list | Removed |
| Afkaar "View Live" link | The site's TLS certificate has expired, so visitors see a browser warning | Project kept, link removed |
| JSON-LD image | Pointed to a file that does not exist | Fixed |

## Technical debt

- `assets/` weighed about 73 MB. Favicons and app icons were 4–5 MB each.
- `manifest.json` used `start_url: "/"`, which is outside the site on GitHub Pages, and listed a missing screenshot.
- `config.js` hard-coded production in both branches of its environment check.
- Security headers such as `X-Content-Type-Options` were set through `<meta>`, where browsers ignore them.
- The skip link was injected by JavaScript. Click tracking only wrote to the console.

## Reused

API endpoints, contact details, social links, CV files, honeypot field, portrait, project descriptions, canonical URL.

## Missing content

Listed in `final-delivery.md`, under "Content placeholders".

## Recommendations carried into the rebuild

1. Put the brand at the centre: official logo, Midnight, Paper, Copper, Sora.
2. Lead with one properly told case study, then smaller projects with genuine screenshots.
3. Remove every third-party runtime dependency.
4. Fix the form contract and show an honest error with an email fallback.
5. Publish only what the CV, the existing site or the brief supports.
