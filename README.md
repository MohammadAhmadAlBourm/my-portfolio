# Mohammad Al Bourm: portfolio

Personal website of Mohammad Al Bourm, Senior Software Engineer and Technology Consultant.

Live: https://mohammadahmadalbourm.github.io/my-portfolio/

Plain HTML, CSS and JavaScript. No framework, build step or third-party runtime code.

## Run it locally

JavaScript modules need a web server, so opening `index.html` directly is not enough. From this folder, run:

```bash
python -m http.server 4173
```

Then open http://localhost:4173. The Live Server extension in VS Code also works.

The contact form calls the live API, whose CORS policy accepts the GitHub Pages address but not this local one. Sending from localhost therefore shows the "could not be reached" message.

## Structure

```
index.html            All content, metadata and structured data
css/tokens.css        Brand colours, type, spacing, motion. Start here for design changes
css/base.css          Element defaults and helpers
css/components.css    Buttons, tags, header, menu, forms, footer
css/sections.css      One block per page section
js/main.js            Starts each feature
js/navigation.js      Header, mobile menu, active section marker
js/animate.js         One-time scroll animations
js/contact.js         Contact form
js/newsletter.js      Newsletter form
js/api.js             API requests and error handling
js/config.js          API address, contact email, timeout
assets/               Brand files, font, icons, images, CV
docs/                 Audit, brand, design system and delivery notes
```

## Common edits

| To change | Edit |
|---|---|
| CV | Replace `assets/pdfs/Mohammad Al Bourm CV.pdf`, keeping the file name |
| API address | `js/config.js` **and** the `connect-src` rule in the Content Security Policy at the top of `index.html` |
| Project images | Add 640 px and 1280 px wide WebP files (16:10) to `assets/images/projects/` |
| Site address | `canonical`, `og:` tags and JSON-LD in `index.html`, plus `sitemap.xml` |

## Credits

Typeface: Sora, SIL Open Font License (`assets/fonts/OFL-Sora.txt`).
