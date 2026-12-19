# Design system (Phase 3)

## How UI/UX Pro Max was used

Its design-system search for this brief suggested a storytelling structure, a brutalist style, a black and blue palette and Archivo with Space Grotesk. The palette and fonts were rejected because the official brand overrides them. These recommendations were adopted:

- Storytelling order, with content fully readable without scroll effects.
- "Spacious" density, and one or two animated elements per view at most.
- Error summary at the top of a failed form, linked to each field, with inline errors kept.
- `scroll-padding` so the sticky header never hides a focused element.
- `text-wrap: balance` on short headings. 44 px touch targets. Reduced-motion final states.

## Principles

1. **One idea, carried through.** The keystone is the memorable element. Everything around it stays quiet.
2. **Structure carries information.** Numbers appear only on the service flow, which is a real sequence.
3. **Weight follows importance.** The flagship project gets a full dark section. The rest get less.
4. **Evidence over adjectives.** No skill bars, no satisfaction scores.

## Information architecture

| Order | Section | Question it answers | Background |
|---|---|---|---|
| 1 | Hero | Who is this and what do they do? | Paper with a Midnight panel |
| 2 | About | What are they like to work with? | White |
| 3 | Expertise | Do they know my stack? | Paper |
| 4 | Experience | Where have they done it? | White |
| 5 | Projects | Can they prove it? | Midnight, then White |
| 6 | Services | What can I hire them for? | Paper |
| 7 | Philosophy | How do they think? | White |
| 8 | Contact | How do I start? | Midnight |

Navigation has five links and a contact button. The logo is the Home link, and the mobile menu also lists Home. Philosophy is reached by scrolling, to keep the bar short.

## User journeys

- **Business owner:** hero → projects → services → "Ask about this" → contact form with the subject filled in.
- **Recruiter:** hero → experience → CV download or LinkedIn.
- **CTO or technical lead:** expertise → Ajman case study → philosophy → contact.

## Layout

- Content width 1280 px. Side margins 20–80 px, fluid.
- Spacing on a 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Left-aligned throughout. No card shadows. Square corners.

| Section | Composition |
|---|---|
| Hero | Large statement on Paper. Midnight panel cut at 60° holds the symbol |
| About | Portrait beside text, with a short fact list |
| Expertise | Six layers stepping outwards from interface to foundations, like a building's elevation |
| Experience | Dates in a left column, roles on the right |
| Projects | Case study with challenge, solution, role, diagram and results. Then one wide project, three smaller ones and a text list |
| Services | Sticky heading beside a two-column list |
| Philosophy | An arch of seven principles with "Architecture before complexity" as its keystone |
| Contact | Direct contact details beside the form |

## Responsive behaviour

| Width | Change |
|---|---|
| ≥ 1280 px | Arch has its principles on both sides, joined by leader lines |
| ≥ 1000 px | Full navigation and angled hero. Below this, a full-screen menu, and the hero panel becomes a band under the text |
| ≥ 900 px | Text and image sit side by side in About, Experience and the wide project |
| ≥ 720 px | Two-column grids. Below this, one column, and the service flow runs vertically |
| 320 px | Smallest supported width |

## Motion

| Moment | Behaviour |
|---|---|
| Page load | The keystone settles into the M once, 900 ms |
| Arch enters view | Stones settle from the base up, then the keystone |
| Service flow enters view | Steps light up in order, one to six |
| Navigation | One marker slides to the active section |
| Project images | Greyscale to full colour on hover or focus. Always in colour on touch screens |
| Buttons | Colour change on hover, 1 px press |

Section-by-section fade-ins were left out on purpose: they delay reading and add no meaning. With reduced motion on, everything shows in its final state. No scroll hijacking and no loading screen, since the page is light enough not to need one.

## Components

`.button` (primary, secondary, on-dark), `.text-link`, `.tags`, `.keystone-mark`, `.field`, `.form-status`, `.facts`. Tokens live in `css/tokens.css`.
