# kindte.ch development guidelines

For anyone, person or agent, changing this repository. The shared
[contributing guide](https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)
and [AI policy](https://github.com/KindTechUK/.github/blob/main/AI_POLICY.md)
apply here. This file adds what is specific to this repository.

This is the Kindtech website, served by GitHub Pages at kindte.ch. It is being
rebuilt from one page into several. Until launch, two sites sit side by side:

- **The live site**: `index.html`, `assets/` and `CNAME` at the root. Leave all
  three exactly as they are. Launch replaces them in one reviewed step.
- **The new site**: an Astro project. Source in `src/`, tests in `tests/`,
  built into `dist/`.

## Where things are decided

| For | Read |
| --- | --- |
| The pages, their addresses, which designs are approved, standing decisions | `.stitch/SITE.md` |
| The look, and the rules every page keeps (section 8) | `.stitch/DESIGN.md` |
| The approved design of one page | `.stitch/designs/<page>-desktop.png` |
| The design's values as CSS | `src/styles/tokens.css` |
| Page addresses, the menu, outside addresses, the list of projects | `src/data/site.ts` |

## Rules

1. Write for a charity worker: British English, plain words, short sentences.
2. Meet WCAG AA: text contrast of at least 4.5 to 1, real headings in order,
   alt text on every picture, a visible focus ring, and every link and button
   usable with the keyboard alone. The smallest text is 14px. The page also
   holds up under the reader's own settings: text at 200% with no sideways
   scrolling, movement only inside `@media (prefers-reduced-motion:
   no-preference)` and over within five seconds, and nothing that shows only
   in the page's own colours, because Windows high-contrast mode replaces
   them.
3. Say what is live. Each project carries one status: "Use it today", "Early
   version", "Opening soon" or "For people who code". A link goes only to
   something a visitor can open today. A project whose page is still to be
   built has `built: false` in `src/data/site.ts`, and its tile shows as plain
   text.
4. Real content only. Every figure, quote and claim comes from the owner or
   from a Kindtech repository. A picture of a result has a caption saying which
   parts are real and which are invented, and credits its data sources in text
   under it.
5. The list of projects in `src/data/site.ts` follows `profile/README.md` in
   `KindTechUK/.github`. Change both together.
6. The site counts no visitors and sets no cookies. Fonts, icons and pictures
   are served from kindte.ch itself.
7. `CNAME` keeps its name and its place.

## Building a page

1. Start from a design that is ticked in section 4 of `.stitch/SITE.md`, and
   work from its picture. Stitch's HTML stays out of the repository; where
   you have it, it is there to read. Write the page by hand from the parts in
   `src/components/`.
2. Before writing a layout, a menu, a form or a script, read its guide:
   `npx -y modern-web-guidance@latest search "<what it does>"`, then
   `retrieve "<id>"`. When the page is written, check it against the rules in
   `AGENTS.md` of the
   [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines).
   `.stitch/DESIGN.md` wins where either differs from it: the site is light
   only and its colours are fixed. Decision 11 in section 6 of
   `.stitch/SITE.md` lists what the site does its own way.
3. Take every colour, size and space from `src/styles/tokens.css`. A value
   that is missing goes into `.stitch/DESIGN.md` first, then into the tokens.
4. Put the page in `src/pages/` at its address from `.stitch/SITE.md`. From
   then on the page holds its own words, and its file in `.stitch/content/` is
   a record of the draft.
5. In `tests/site.test.mjs`, add the page to `pages` and take its address off
   `notBuiltYet`. In `src/data/site.ts`, set `built: true` for a project page.
6. The page is done when `npm test` passes, it matches its design side by side
   at 1280 wide, it reads well at 390 wide, and you have tabbed through it.

## Adding a blog post

A post is one Markdown file in `src/content/blog/`. The file's name is the
post's address: `my-first-post.md` is served at `/blog/my-first-post/`. The
Blog page, "More posts" and the post's own page are all drawn from that file.

1. At the top of the file give `kind` ("Thinking piece" or "Event recap"),
   `title`, `summary` (one or two sentences, shown on the post's card), `date`
   (written as `2026-12-11`) and `author`. The build stops with a plain
   message when one is missing.
2. For a photo, put the picture beside the post and give `photo`
   (`./my-first-post.jpg`) and `photoAlt`, which says what the photo shows.
   `photoCaption` is the line under it. The photo is cut to three wide by two
   tall.
3. Write the post under the details: paragraphs, headings from `##` down,
   lists, links, quotes and pictures. A quote ends with a line of its own
   saying who said it. A picture inside the post has alt text.
4. With the first real post, delete the four `stand-in-*.md` files. Blog then
   joins the menu and the footer by itself. In `tests/site.test.mjs`, put the
   real post in `pages` in place of the stand-in, and write "8. The blog" for
   the real posts, with Blog in the menu after Research.
5. The post is done when `npm test` passes and you have read it at 1280 and
   390 wide.

## Tests

`npm test` builds the site, then checks the built pages as a browser gets
them. It needs Google Chrome on the computer. The tests look only at built
pages, never inside the code, and their expected values are written out from
`.stitch/SITE.md`, `.stitch/DESIGN.md` and the page words.

The checker (axe) cannot judge text that sits on a gradient. When you put
text on a new tint or glow, work out the contrast against the tint at full
strength.

Check high-contrast mode by the colours the browser reports
(`getComputedStyle`), in a page opened with `forcedColors: "active"` and no
other setting. Headless Chrome on a Mac does not paint the replaced colours,
and adding `reducedMotion` to the same page stops them being replaced.

## Astro

The site uses Astro 7. Read its current documentation before changing
`astro.config.mjs` or adding an integration: version 7 differs from older
versions in ways that are easy to get wrong from memory. Three that have
already mattered:

- The compiler stops on an unclosed tag. Older versions repaired it quietly.
- `npm run preview` keeps running in the background when it is not started
  from a terminal. Stop it with `npx astro preview stop`.
- The build rewrites the `animation` shorthand with a length of `0s`, and at
  `0s` an animation that follows scrolling (`animation-timeline`) does
  nothing. Write `animation-name`, `animation-duration: 1ms` and the rest one
  by one, as `src/components/Commands.astro` does. The dev server leaves the
  shorthand alone, so check on the built page.

## Commits and pull requests

- Conventional commit subjects (`feat:`, `fix:`, `docs:`, `chore:`). One
  change per pull request.
- Leave tool trailers such as `Co-authored-by` out of commits. Say in the
  pull request description which AI tools did a meaningful part of the work,
  or write "None".
- Include a screenshot in the pull request for anything a person looks at.
