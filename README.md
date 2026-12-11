# kindte.ch

The Kindtech website: one page that shows every Kindtech project and how to get involved.

[The site](https://kindte.ch) · [Questions and ideas](https://github.com/KindTechUK/uk-open-data/discussions) · [Contribute](https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)

<img src="assets/analysis-need-map.png" width="480" alt="Map of south-east London boroughs. Lewisham and Greenwich are shaded by how many people a charity reached for every 100 in need.">

People reached for each 100 in need, by local authority, as the site shows it.
Real boroughs and real need figures; the counts are invented.

## Try it

The site is being rebuilt from one page into several. Until the new site
goes live, both are here.

**The live site** needs nothing installed. Open `index.html` in a browser, or
serve the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

**The new site** needs [Node.js](https://nodejs.org) 22.23 or later.

```
npm install
npm run dev
```

Then open http://localhost:4321. `npm test` builds the site and checks the
built pages; it needs Google Chrome. Astro, the tool that builds the site,
sends its makers anonymous usage figures from your computer unless you turn
that off once with `npx astro telemetry disable`.

## What is here

The live site lists every Kindtech project, shows the analyses of Kindtech
Evidence, and says how data is handled, how the work is paid for and how to
contribute. It is served by GitHub Pages at [kindte.ch](https://kindte.ch).

- `index.html`: the whole live page, with its styles.
- `assets/`: the live page's pictures. The two maps of reach are drawn by the
  uk-open-data package; the others come from the page that runs the
  analyses. Each caption on the page says which parts are real and which
  are invented.
- `CNAME`: tells GitHub Pages the site's address. Leave it as it is.

The new site has a page for each part of Kindtech's work. So far: the home
page, Open tools, the UK open data package, Analects, open-foi, Product,
Kindtech Evidence, Folio, Research and Charity AI use cases.

- `src/pages/`: one file for each page, holding its words.
- `src/content/blog/`: the blog's posts, one Markdown file each. They are
  stand-ins until the first real post.
- `src/components/` and `src/layouts/`: the parts pages are made of, such as
  the menu, the tiles and the charts.
- `src/styles/tokens.css`: the colours, type sizes and spacing.
- `src/data/site.ts`: page addresses, the menu and the list of projects.
- `src/assets/`: pictures. The maps in `src/assets/evidence/` are cut from the
  pictures in `assets/`.
- `tests/`: checks of the built pages.

## Changing it

Read [AGENTS.md](AGENTS.md) first. The short version: plain words, a page
anyone can use (WCAG AA), say what is live, and keep the list of projects in
step with the organisation page. To contribute to Kindtech's tools, see the
[contributing guide](https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md).
