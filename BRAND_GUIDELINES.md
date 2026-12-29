# Brand guidelines

How the Aastha Nikhare portfolio looks, moves and sounds. The values come from the code. If this page and the code disagree, trust the code and update this page.

- UI color roles, type, spacing and motion: [src/styles/global.css](src/styles/global.css)
- Illustration, brand and effect colors: [src/styles/palette.css](src/styles/palette.css)
- Live examples of the components: the `/components` page

## The idea

Aastha is a UI and Frontend Developer who designs interfaces and then builds them. The site makes that point by looking like a code editor that someone with a good eye for color has moved into.

- **A workspace.** Navigation is a file sidebar (`home.jsx`, `about.md`, `journey.log`), with a path bar above the page and a status bar below it.
- **Warm.** Violet, lavender and gold keep the editor idea from feeling cold.
- **Working, not decorative.** Demos can be used: the booking screen books, the notes drop into the frame, the footer letters can be dragged.

When you add something, ask whether it belongs in that workspace and whether it does something.

## Logo

The logo is a geometric **AN** monogram: heavy uprights, with a lighter crossbar in the A and a lighter diagonal in the N.

| File | Use on | Uprights | Accent strokes |
| --- | --- | --- | --- |
| [an-light.png](src/assets/images/an-light.png) | Dark backgrounds | about `#956FD2` | about `#D5C1FE` to `#E2D3FC` |
| [an-dark.png](src/assets/images/an-dark.png) | Light backgrounds | about `#200B32` | about `#8D55DA` |

The file name describes the logo's own color, not the theme it is for. The logo colors are sampled from the images, so treat them as approximate.

- **Size:** 76 to 102px wide in the sidebar and 64px in the mobile bar. Don't go below 64px.
- **Clear space:** at least the width of one upright on every side.
- **Alt text:** `Aastha Nikhare`.
- Don't recolor, stretch, rotate, outline or add a shadow to it.
- Don't use the gold laurel `logo1` files. They are an earlier logo that the site no longer uses.

The large outlined **developer** wordmark in the footer is a signature, not a second logo. Use it once per page, in the footer.

## Color

The site has a dark and a light theme. It follows the visitor's system setting until they use the switch. Design and check both.

### Core roles

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--canvas` | `#0C0B13` | `#FAF9FE` | Page background |
| `--surface` | `#13101F` | `#FFFFFF` | Cards and panels |
| `--surface-raised` | `#211938` | `#EEE9FA` | Selected or raised surfaces |
| `--text` | `#F7F5FF` | `#1B1330` | Headings and main text |
| `--muted` | `#C0BACF` | `#514966` | Supporting text |
| `--light-muted` | `#A49BB9` | `#685E7C` | Captions and placeholders |
| `--lavender-deep` | `#C4A8FF` | `#58379F` | Links, eyebrows, icons |
| `--accent` | `#EAC76B` | `#825900` | Gold as text, focus rings, small highlights |
| `--accent-fill` | `#EAC76B` | `#F0C95C` | Gold as a button fill |
| `--on-accent-fill` | `#0C0B13` | `#1B1330` | Text on a gold fill |
| `--violet` | `#664EAE` | `#664EAE` | Text selection and decoration |
| `--line` | lavender at 20% | violet at 19% | Borders and dividers |

### Status

Each color has a matching `-light` background, such as `--color-success-light`.

| Token | Dark | Light |
| --- | --- | --- |
| `--color-success` | `#9DE6B8` | `#14633B` |
| `--color-warning` | `#F4D983` | `#775200` |
| `--color-error` | `#FFABB1` | `#AB2034` |
| `--color-info` | `#AAD3FF` | `#234D9C` |

### Using color

- Violet and lavender set the mood. Gold marks the one thing to notice, usually the main action.
- Use `--accent` for gold text and `--accent-fill` for gold buttons. In the light theme they differ, because bright gold is too pale to read as text.
- Don't use `--violet` for text in the dark theme. Its contrast there is only 2.6 to 3.0:1.
- Never rely on color alone. Pair it with a label, an icon or a shape.
- Use tokens, not raw values. `npm run check:colors` fails on raw colors outside the approved files.
- UI should use the roles in `global.css`. `--palette-*` tokens are for illustrations, brand logos and effects.

### Contrast

These are the lowest ratios for each color across `--canvas`, `--surface` and `--surface-raised`. Normal text needs 4.5:1 to meet WCAG AA.

| Token | Dark | Light |
| --- | --- | --- |
| `--text` | 15.4:1 | 14.9:1 |
| `--muted` | 8.9:1 | 7.1:1 |
| `--light-muted` | 6.3:1 | 5.1:1 |
| `--lavender-deep` | 8.2:1 | 7.2:1 |
| `--accent` | 10.2:1 | 5.2:1 |
| `--violet` | 2.6:1 (decoration only) | 5.4:1 |

Text on a gold button is 12.0:1 in dark and 11.2:1 in light.

## Typography

| Token | Font | Use |
| --- | --- | --- |
| `--font-heading`, `--font-mono` | Geist Mono | Headings, navigation, buttons, labels, code |
| `--font-body` | Geist | Paragraphs, form fields, longer reading |

Both load from Google Fonts in [index.html](index.html).

- Headings use weight 600 by default, with 1.1 line height and tight letter spacing (-0.02em to -0.035em).
- Body text is weight 400 at 16px, with 1.7 line height.
- New section titles use `--section-title`, which scales from 1.6rem to 2.25rem.
- Keep supporting paragraphs to about 560px wide.
- Write headings in sentence case.
- Caveat, a handwritten font, appears only in "Things I Love". Don't use it elsewhere.

## Shape and space

- **Corners are nearly square:** 1 to 4px, using the `--radius-*` tokens. Even `--radius-pill` is 4px. Don't add large rounded corners.
- **Borders do the separating.** Use a 1px `--line` border first. Shadows are very soft.
- **Spacing** uses `--space-xs` (4px) to `--space-6xl` (160px).
- **Content** is at most 1140px wide (`--max-width`).
- **Layout:** the sidebar shows above 900px. At 900px and below it becomes a top bar with a slide-in menu.

## Icons and images

- Import icons from [src/components/icons](src/components/icons) so they stay one family.
- **Characters** stand for things and ideas: projects, mail, coffee, a bug. Use them in cards, headings and empty states.
- **Plain controls** stand for actions: arrows, close, menu, check, download. They have a violet stroke, usually with a gold accent, and never a face.
- **Social links** are characters in their platform's color, softened a little (`--palette-social-*`). GitHub stays violet, and X is cream and gray. The GitHub and share buttons keep plain logos. Tech stack logos keep their own colors.
- Characters come alive at 40px and up, with arms, legs and a reaction on hover, tap or focus. Smaller ones stay still, and below 20px they lose the face. Keep to one or two moving characters per view. Put one beside a section heading (48px) or standing on the first card with `character-perch` (64px).
- On a filled button, use a plain control or a one-color icon, so it takes the button's text color.
- An icon that acts alone needs an accessible name. Decorative icons are hidden from screen readers.
- Navigation markers have a meaning: folders are filled, files are outlined and colored by type.
- Show real project screens. Don't use stock photos as evidence of work.
- Describe what an image shows in its alt text, or use an empty `alt` if it is decorative.

## Buttons

Primary buttons read as a code tag: `<View My Projects />`. On hover, focus or press, a highlight steps across the label like selected text.

- Use `TagButton` for page actions, or `Button` when you need sizes, icons or a loading state. Don't type the brackets yourself.
- Aim for one primary button per view. Use the quieter variants for the rest.
- Keep page buttons at least 44px high.
- Start the label with a verb and say what happens: "Send message", not "Submit".

## Motion

Motion should explain a change or reward curiosity. It should never make someone wait.

- **Small changes:** `--transition-fast` (0.2s) or `--transition` (0.35s).
- **Sections:** wrap them in `AnimatedSection`, which plays a short fade and rise once.
- **Signature moments:** the button highlight, the footer letters drawing in, and the theme change, which rewrites the page line by line behind a gold cursor. Keep these special by not adding many more.
- **Reduced motion:** always respect it. CSS animations are already shortened globally, but animations written in JavaScript must check `useReducedMotion`.

## Voice

Aastha speaks in the first person: warm, direct and specific.

| Principle | Write | Avoid |
| --- | --- | --- |
| Say what you do | "I design it, then I build it" | "Passionate about crafting digital excellence" |
| Give the reason | "I share work early so others can shape it while there's still time to change it." | "I value collaboration." |
| Invite people in | "The booking screen works, so try it." | "Click here to view the demo" |
| Help when it fails | "Failed to send message. Please try again." | "Error 500" |

- The title is **UI and Frontend Developer**. Use "UI & Frontend Developer" only where space is tight, such as the browser tab.
- Use contractions and everyday words.
- Only state results that can be backed up. Leave a number out if you can't say where it came from.
- Empty states say what is missing in plain words: "No projects to show yet."

## Accessibility

- Everything works with a keyboard and shows a visible focus ring. The default is 2px of `--accent`.
- Form fields have visible labels, and errors say what to fix.
- Text meets WCAG AA contrast in both themes.
- Pages have one `h1`, even if it is visually hidden.

## Before you publish

- [ ] Looks right in dark and light themes
- [ ] Works at phone width, at 900px and on a wide screen
- [ ] Works with a keyboard and with reduced motion on
- [ ] Uses color, spacing and radius tokens
- [ ] Has one clear main action
- [ ] Copy sounds like Aastha and every claim is true
- [ ] `npm run lint` passes
