---
name: Kindtech (Luminous Craft)
colors:
  surface: '#fff8f0'
  surface-dim: '#ecdccb'
  surface-bright: '#fff8f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fdf0e3'
  surface-container: '#fae6d3'
  surface-container-high: '#f6dcc4'
  surface-container-highest: '#f1d2b6'
  on-surface: '#0b1c30'
  on-surface-variant: '#52483f'
  inverse-surface: '#213145'
  inverse-on-surface: '#fff3e8'
  outline: '#8b7662'
  outline-variant: '#e5d3c0'
  surface-tint: '#f97316'
  primary: '#b5390b'
  on-primary: '#ffffff'
  primary-container: '#f97316'
  on-primary-container: '#0b1c30'
  inverse-primary: '#ffc29c'
  secondary: '#7a4a00'
  on-secondary: '#ffffff'
  secondary-container: '#eaa100'
  on-secondary-container: '#2a1a00'
  tertiary: '#9f1239'
  on-tertiary: '#ffffff'
  tertiary-container: '#e64570'
  on-tertiary-container: '#3f0716'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe2d0'
  primary-fixed-dim: '#ffc29c'
  on-primary-fixed: '#3b1203'
  on-primary-fixed-variant: '#9a3412'
  secondary-fixed: '#fff1c9'
  secondary-fixed-dim: '#ffdc82'
  on-secondary-fixed: '#2a1a00'
  on-secondary-fixed-variant: '#6b4100'
  tertiary-fixed: '#ffe1e8'
  tertiary-fixed-dim: '#ffb5c5'
  on-tertiary-fixed: '#3f0716'
  on-tertiary-fixed-variant: '#881337'
  background: '#fff8f0'
  on-background: '#0b1c30'
  surface-variant: '#f1d2b6'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 70px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 54px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.005em
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# Design System: Kindtech

**Stitch project:** `11831542483353618723` ("Kindtech home: design-led tech")
**Stitch design system:** "Luminous Craft", `assets/34722c76b1764437a4a4be204bebf42f`

This file describes the look the owner chose on 7 December 2026: design G from the third round. Stitch wrote this design system itself for that design. The type, shapes and spacing above and sections 1 and 3 to 7 are Stitch's, copied from the project, with the audience line in section 1 corrected. Section 8 holds Kindtech's own rules, which sit on top and win where they disagree.

**The colours are Kindtech's, not Stitch's.** On 8 December 2026 the owner replaced Stitch's indigo and mint, which looked cold and did not sit with the wordmark, with the "Sunrise" palette in section 2. It starts from the wordmark's two colours: navy for text and orange for the main actions. The `colors` above and every colour named in sections 2, 5, 7 and 8 are Sunrise. The pictures of Home and Kindtech Evidence in `.stitch/designs/` were drawn before the change: follow them for layout, and this file for colour.

Stitch's own copy of the design system was given the same orange, gold, rose and warm neutral on 8 December (it is now version 2). Stitch works out its own shades from those four: its page is `#fff8f4` and its text is dark brown, `#26190a`, where ours is navy. It has no setting for the text colour. So a Stitch design shows the right family of colours, and this file gives the exact ones.

It replaces the first version of this file, which was copied from today's single page and made every design look like that page. That version is kept in `.stitch/designs/round-1/`.

## 1. Brand & Style

A design-led technology company look: welcoming, approachable and carefully made. A bright, airy page with rich, soft glowing washes of colour, so it feels clear and hopeful and never like documentation.

The visual language blends minimalism (generous white space, crisp type hierarchy, uncluttered layouts) with glassy surfaces (translucent, glossy cards and subtle blur behind them) and a modern geometric structure. Every surface feels layered, tactile and luminous.

- **Audience (Kindtech's, not Stitch's):** charity staff and people across civil society, most of whom do not code; then technologists who may want to help. Stitch wrote "design-conscious teams and builders" here. That is wrong for Kindtech and is not followed.
- **Feeling:** confident, inspired and easily guided. Warm, with craft showing.

## 2. Colors

The "Sunrise" palette. A warm cream page (`#fff8f0`) with white raised surfaces (`#ffffff`), so the glowing washes have room. Everything starts from the wordmark: its navy and its orange.

- **Navy ink (`#0b1c30`):** the wordmark's navy. All headings and body text. Secondary text is a warm grey-brown, `#52483f`.
- **Orange (`#f97316`):** the wordmark's line. Main buttons, the dot in the opening label (it pulses twice, then rests), and the Product accent. It is a fill: text on it is navy ink (6.1 to 1), never white (2.8 to 1). As text use the dark forms: `#b5390b` for links and the current menu item, `#9a3412` on an orange tint. The focus ring is `#c2410c`.
- **Gold (`#eaa100`, tint `#fff1c9`):** the Open tools accent, and the "Early version" tag. As text use `#7a4a00`.
- **Rose (`#e64570`, tint `#ffe1e8`):** the Research accent. As text use `#9f1239`.
- **Leaf green (tint `#dcf2d6`, text `#1f5121`):** only the "Use it today" tag.
- **Warm lines:** `#e5d3c0` for borders and dividers, `#8b7662` where a line must be seen (a chart's axis).
- **Gradient words:** deep orange to orange to rose (`#c2410c`, `#dc4c0a`, `#e11d48`).
- **Glows:** soft washes of gold (`#ffe2a0`), peach (`#ffd6be`), rose (`#ffcedb`) and apricot (`#ffe0be`) behind the page.
- **Charts:** two series, in this order: orange `#f97316`, then blue `#335f9f`. Each bar carries its value as text, because the orange alone is under 3 to 1 on white. The shades inside the map pictures belong to the pictures and are not part of this palette. They are the map colours of the UK open data package, which are built from the two colours above: `#f97316` is the fifth of its ten oranges and `#335f9f` the eighth of its ten blues. A map of a charity's own work is orange and a map of the place is blue.

Each of the three kinds of work keeps one accent wherever it appears: Open tools gold, Product orange, Research rose.

Gradients stay soft and atmospheric: washes behind cards, or a thin border highlight. Never a harsh fill behind body text.

## 3. Typography

**Plus Jakarta Sans** for display and headings: geometric and expressive. **Inter** for body text and labels: crisp and very legible.

- Large headlines use tight tracking (`-0.03em` to `-0.02em`).
- Body text keeps a relaxed line height of 1.5 to 1.6.
- Lines stay short enough to read with ease. Small text (15px and 16px) runs no wider than 37.5rem (600px), about 80 characters a line. Lead text (18px) runs no wider than 42rem.
- On a phone the display and headline sizes step down (`display-lg-mobile`, `headline-lg-mobile`).
- Commands and code are set in the reader's own fixed-width font, at body size. No code font is downloaded. Stitch draws them in JetBrains Mono; the site does not load it.

The owner chose serif headings in round one, before asking Stitch for a free hand, and then chose this design, which has none. This design's type stands unless the owner says otherwise.

## 4. Layout & Spacing

A 12-column fluid grid with generous margins and room between sections. White space is part of the structure, so glows and layered cards never feel cramped.

- **Desktop (1024px and up):** 12 columns, 24px gutters, 32px minimum margins, content no wider than 1280px.
- **Tablet (768 to 1023px):** 8 columns, 20px gutters, 24px margins. Card grids go from three or four columns to two.
- **Phone (under 768px):** 4 columns, 16px gutters and margins. Side-by-side layouts stack, 24px apart.

## 5. Elevation & Depth

Hierarchy comes from glossy glass surfaces, crisp 1px borders and soft layered shadows.

- **Glass surfaces:** floating cards and the navigation bar use white at about 78% opacity with a 16px background blur, so the colour washes show softly through. The navigation bar uses a stronger glass, white at 88%, so its words keep 4.5 to 1 when a dark picture scrolls under it.
- **Borders:** every raised surface has a subtle 1px border (`rgba(15, 23, 42, 0.06)`) or a top-edge highlight.
- **Shadows:** diffuse, low and tinted with slate and warm orange (`0 4px 12px -2px rgba(15, 23, 42, 0.04), 0 16px 32px -8px rgba(201, 86, 18, 0.08)`), so cards seem to hover.

## 6. Shapes

Rounded: approachable, with geometric precision.

- **8px:** small controls.
- **16px:** standard cards, menus and main buttons.
- **24px:** large feature cards and bento containers.
- **Pill:** status tags, filter tags and the floating navigation bar.

## 7. Components

- **Buttons:** main buttons are orange (`#f97316`) with navy text, 16px corners and a soft orange shadow on hover. Second buttons are translucent white glass with a 1px warm border.
- **Cards:** glossy layered containers, 16 to 24px corners, 1px translucent border, 24px padding.
- **Tags:** pill-shaped, with a soft tint of leaf green, gold or peach behind dark text.
- **Form fields:** white fill, 12px corners, a 3px deep orange (`#c2410c`) focus ring. The 1px border is `#8b7662`, 4.3 to 1 on white: the edge of a box must stand at least 3 to 1 against its fill, and Stitch's own border (about 2.3 to 1) does not. A label sits above each box. A box is at least 48px tall and the text typed into it at least 16px. An error shows only after the reader has used the box or pressed the button: a red edge (`#ba1a1a`, 6.5 to 1 on white) with an icon and words under the box, never colour alone. Only the first press of Send sends the message; a line beside the button then says "Sending…". There is no spinner: one could run past five seconds.
- **Lists:** airy vertical stacks, 8px apart, with a clear leading icon.
- **Floating navigation bar:** a pill-shaped glass bar centred at the top of the page. The Kindtech name is at its left and the links at its right. Every item is a plain link, Contact among them: the bar holds no button (the owner, 11 December). The current page is underlined as well as coloured, and so is the part of the site the reader is in; both are marked for a screen reader too (`aria-current`). Under the pointer a link turns navy. The bar stays at the top of the window only when the window has room for it: at least 20rem wide and 35rem tall, measured in the reader's own text size. In a smaller window, or with scripts off on a phone, it scrolls away with the page.
- **Bento tiles:** an uneven grid of cards with soft glows in their corners.
- **Path:** a project page, Kindtech Evidence and a blog post open with a path: the page above, then the page itself. It is small text (14px) in soft ink, with a › between the steps. The page itself is navy and heavier, and it is a link marked as the current page. The path is one part, the same wherever it is used. A screen reader hears it as "Breadcrumbs" and does not read the › out.
- **Command block:** lines to type, exactly as the project's README gives them, in a tinted frame at body size in the reader's own fixed-width font. A line wider than the frame does not wrap: the lines scroll sideways inside the frame, by finger or by keyboard. Where there is more to one side, the lines fade out over 3rem at that edge, so a cut-off command is not read as a whole one. The frame and the focus ring stay whole.
- **Row cards:** a card of rows (rules, steps, examples) is as wide as a line of small text and the space round it, about 41rem. Both kinds, named rows and numbered rows, are that one width.
- **Command output as a picture:** on the page of a command-line tool, the opening picture can be what the tool printed. It is text, in a small white window with three dots in its bar: the line that was typed in bold, then the output, at 14px in the reader's own fixed-width font. A long line wraps and keeps its indent, so nothing scrolls sideways. The words are copied from the project's README, unchanged, and the caption under the window says where they came from.
- **Post cards:** on the Blog each post is a card: a tag for its kind, the title, a small line with the date and the author, then one or two sentences. The newest post is a wide card with a frame for a photo, three wide to two tall, beside its words; in a narrow card the frame goes above the words. The other posts sit three to a row. The tag is pale gold (`#ffddaf`) for an event recap and soft peach (`#ffdbca`) for a thinking piece, with navy ink on both (13.3 to 1). The words say the kind, so the tint is never the only sign.
- **Post page:** a blog post is one column in the middle of the page, no wider than a line of small text (37.5rem). At its top: a path back to the Blog, the tag for its kind, the title, and a small line with the date and the author. A photo, if the post has one, sits in a frame three wide to two tall, with its caption under it; the photo is cut to fit the frame. A post with no photo has no frame. The post itself is plain text with no card around it. Its first paragraph is larger (18px) and the rest is body text (15px). A heading inside the post is 24px, and a smaller heading under it is 20px. Lists keep their bullets or numbers. A link inside the post is underlined. A quote is set apart by a 3px deep orange line (`#c2410c`, 4.9 to 1 against the page) down its left side, with who said it under it in smaller, softer text. "More posts" follows at full page width, as post cards. A card's title is the link to its post, and the whole card is the target.
- **Touch targets:** on a touch screen (`pointer: coarse`) a link or button that stands on its own is at least 44px tall and wide. A link inside a sentence keeps the height of its line.

## 8. Kindtech's rules on top

These come from the owner's decisions and are not Stitch's. They apply to every page.

1. **Light and bright only.** No dark sections and no dark mode.
2. **Plain words.** British English, short sentences, no jargon, no exclamation marks. Write for a charity worker. Apostrophes and quote marks are curly (’ “ ”); commands and code keep straight ones. In running text a non-breaking space holds together a date ("29 November 2026"), a number and its unit ("480 MB") and a name that reads wrongly when split ("Kindtech Evidence", "DataKind UK"). A heading and the words of a link keep ordinary spaces, so they can wrap when the text is very large.
3. **WCAG AA.** Text contrast of at least 4.5 to 1 (3 to 1 for large text), real headings in order, alt text, full keyboard use, a visible focus ring. The page holds with text at 200%, with no sideways scrolling. Nothing moves by itself for more than five seconds, and movement is off for a reader who has asked for less of it. A change that only follows the reader's own scrolling, such as the fade at the edge of a command block, is not movement and stays. Nothing depends on the page's own colours being shown, because Windows high-contrast mode replaces them; a drawing made only of coloured shapes keeps its own colours there, as a picture does. The current page in the menu is underlined as well as coloured.
4. **No text under 14px.** Stitch's `label-md` (12px), `label-sm` (11px) and `body-sm` (13px) are not used on the site. Small labels use `label-lg`; small body text uses `body-md`.
5. **Gradient text is for a few words of a large headline only,** and both ends of the gradient must pass 3 to 1 against the page.
6. **Orange, gold and rose are fills, not text colours.** Text on them is navy ink. Text in those hues uses the dark forms in section 2. White text never sits on the orange.
7. **Real content only.** No invented figures, testimonials, logos or claims. Stitch invents these freely; every design is checked for them.
8. **Say what is live.** Status tags are "Use it today", "Early version" and "Opening soon", and "For people who code" for something that needs code to use. Nothing links to something that is not open.
9. **Pictures of results** carry a caption saying which parts are real and which are invented.
10. **Showpieces belong to their product.** The big annotated map, the big chart and the layered product cards are for the Kindtech Evidence page. The home page shows the whole range and leads with the vision.
11. **Stitch's HTML is reference only.** Pages are hand-built to match the approved designs.
12. **Words get stronger under the pointer, never lighter.** A link in the menu or the footer turns navy. The title of a card stays navy and gains an underline. Buttons keep their look. (The owner, 11 December.)
13. **More contrast when the reader asks for it.** When the reader's device asks for more contrast (`prefers-contrast: more`), the edges of cards, panels and boxes use the strong line colour (`#8b7662`) in place of the faint one.

## 9. Notes for generating more pages in Stitch

- Generate inside project `11831542483353618723` and pass the design system `assets/34722c76b1764437a4a4be204bebf42f`, so every page shares this look.
- Describe structure and content in the prompt, in this design's own terms: floating pill navigation, a large centred headline with one gradient phrase, soft colour glows, glossy rounded cards, a bento grid.
- Give the real words from `.stitch/content/<page>.md` and tell Stitch to add nothing. Then check the result for invented content, heading order, text size and contrast.
- Prefer an edit to a fresh generation once a page is close.
- Keep each request short, about 300 words or fewer. Longer ones fail with "Internal error encountered". Build a page in stages: structure, then words section by section, then fixes.
- A request that times out has usually still worked. List the screens and look for a new one before trying again. It can take 25 minutes to show (11 December): wait thirty before sending it again.
- Ask for navy text (`#0b1c30`) and navy text on orange buttons in each request, and for no indigo, blue or mint. Stitch's design system would otherwise use dark brown text.
- Stitch draws Contact in the menu as an orange button. On the site it is a plain link (the owner, 11 December). Ask for "Contact" as the last link in the menu, with no button there.
- Stitch draws its own logo (a square icon). Ask for wordmark A: the word "Kindtech" in Plus Jakarta Sans bold over a 3px orange (`#f97316`) line as wide as the word.
