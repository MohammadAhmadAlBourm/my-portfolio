# Final delivery (Phase 6)

19 December 2026. Changes are in the working tree. Nothing has been committed, pushed or deployed.

## What was redesigned

The whole page: layout, type, colour, navigation, content, forms and motion, built on the Keystone brand kit. The idea is in `brand-integration.md` and the decisions are in `design-system.md`.

| | Before | After |
|---|---|---|
| Third-party runtime files | Bootstrap, Font Awesome, SweetAlert2, Google Fonts | None |
| Assets in the project | about 73 MB | about 1 MB |
| First load, empty cache | not measured | 146 KB |
| Sideways scrolling on a 390 px phone | Yes | No |

## Features

- Sticky header with a sliding keystone marker, and a full-screen mobile menu.
- Hero with the official symbol, whose keystone settles into place once.
- Ajman Tourism case study with a process diagram marking the parts Mohammad built.
- Genuine screenshots of four public project sites, replacing the repeated stock photo.
- An arch of seven engineering principles that highlights each stone with its text.
- "Ask about this" links that fill in the contact form's subject.
- Form errors beside each field and in a linked summary, and an email fallback if sending fails.
- Search and social metadata, structured data, sitemap, icons and web manifest.

## Integrations

| Integration | Status |
|---|---|
| `POST /contact-us` | Kept, and corrected to match `SubmitContactForm.cs`: first and last name, optional phone, 4,000-character limit, no blocked headers. Also sends `name`, in case an older API version is deployed |
| `POST /subscribe` | Kept. Now tells subscribers to confirm by email when the API asks for it |
| WhatsApp, email, LinkedIn, GitHub, X, CV | Kept. The floating WhatsApp button is now a contact link |
| Browser-only "CSRF token", attempt counter and security log | Removed. They gave no protection, and the API has its own rate limiting |
| API project | Not modified |

## Files

- **Created:** everything in `docs/`, `css/tokens.css`, `css/base.css`, `js/animate.js`, `js/api.js`, `js/config.js`, `js/newsletter.js`, `site.webmanifest`, `sitemap.xml`, `assets/brand/`, `assets/fonts/`, brand icons, project images, social image.
- **Rewritten:** `index.html`, `css/components.css`, `css/sections.css`, `js/main.js`, `js/navigation.js`, `js/contact.js`, `README.md`.
- **Removed:** 13 old stylesheets, 4 old scripts, `config/`, `manifest.json`, oversized icons, stock photos, old screenshots. All remain in git history.

## Content placeholders

These gaps were left out of the website instead of being guessed.

| Gap | Where it would go |
|---|---|
| Mohammad's own role on eTickets, Wings, Space Falcon, Dawaa-e and Afkaar. Only the employer is documented | Project texts |
| Technologies used on Wings, Space Falcon and Dawaa-e | Project texts |
| Measured results for any project except Ajman Tourism and reporting | Project texts |
| Screenshot of the Ajman eServices platform. The public site blocks automated capture | Case study |
| Past freelance or consulting clients | Experience |
| Certifications and testimonials | None published |

## Please confirm

1. **Name.** The text says "Mohammad Bourm", as in the brief. The logo, CV and LinkedIn say "Mohammad Al Bourm". Structured data lists both.
2. **Challenge wording.** The one-line problem statements for projects were written from the existing descriptions. Check that they are fair.
3. **Client permission** to show the four screenshots.
4. **Availability.** "Open to freelance and remote work" comes from the old footer. Check that it is still true and allowed by your employer.

## Testing

Run in Chrome against a local server, with API responses simulated.

| Check | Result |
|---|---|
| Sideways scrolling at 15 widths, 320–2560 px | None |
| Console errors, missing files, broken internal links | None |
| axe accessibility checks (WCAG 2.2 A and AA), phone and desktop, including the open menu and form errors | 0 violations |
| Keyboard: visible focus on every stop, menu closes with Escape and returns focus | Pass |
| Navigation targets and active marker, six links | Pass |
| Contact form: empty, invalid, sent, rejected, rate limited, server error, offline, double click, very long message | Pass |
| Newsletter: confirmation needed | Pass |
| Reduced motion | Final states shown |
| Layout shift | Under 0.001 |
| Largest content paint, slow 4G with 4× slower processor | 2.7 s on phone size, 2.5 s on desktop size |

External project links were opened separately: all respond except Afkaar, whose certificate has expired.

## Known limitations

- **No real message has been sent.** `api-mohammadbourm.runasp.net` could not be resolved from the network used for this work, and neither could `runasp.net` itself, so the live API was not tested. Send one message from the published site after deploying.
- Safari, Firefox and physical phones were not tested.
- `assets/pdfs/Mohammad  Al Bourm Resume - CV.pdf` (two spaces) is an outdated CV that lists MLG as the present job. The site does not link to it, but it is still public.
- The current CV says "Arabic International University". The website says "Arab International University".
- The 73 MB of old assets remain in git history, so cloning is still slow.
- A `robots.txt` was not added: search engines only read it at a domain's root, which a GitHub Pages project site does not control. The page itself allows indexing.
