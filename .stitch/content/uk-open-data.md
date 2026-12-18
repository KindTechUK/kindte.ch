# UK open data package — draft words

Status: first draft by Claude, 5 December 2026. Not yet edited by the owner.
Design: Project. This page is the example the Project design is drawn from; Analects, the skills, open-foi, Folio, the plugins and the use cases list reuse it.
Sources: the `uk-open-data` README and today's `index.html`. Checked again against the README on 8 December 2026 (commit d3afc4b): the commands, the five case studies, the links and the licence match.
Designed: 8 December 2026, `.stitch/designs/project-desktop.png`. The owner approved the design the same day ("yes looks good").
Built: 8 December 2026, as `src/pages/open-tools/uk-open-data.astro`. The built page holds the words from now on; this file is a record of the draft.
For the build: the picture needs its data sources credited in text under the caption, as on the Evidence page. The README now links to PyPI and to GitHub Discussions; the page does not yet.

For the owner to settle:
- Section 5 names the five charities in the case studies, as the package's README does. Say if the site should not name them.
- No link to PyPI or to GitHub Discussions yet: today's page lists both as "add when live". Tell me if they are live.

## Menu

Kindtech (wordmark) · About · Open tools (current section) · Product · Research · Contact

**Path above the heading:** Open tools › UK open data package

## 1. Opening

**Tag:** Use it today

**Heading:** UK open data package

**Lead:** UK public data in one Python package. Load it, join it to your own data, and get figures you can check.

**Who it is for:** For people who code. It is called `uk-open-data`.

**Buttons:** Read the docs (https://kindtechuk.github.io/uk-open-data/) · See the code on GitHub (https://github.com/KindTechUK/uk-open-data)

**Picture:** the map of people reached by neighbourhood (`assets/analysis-deprivation-map.png`).
**Caption:** People reached, by neighbourhood, drawn by this package. Real neighbourhoods of Lewisham and Greenwich; the counts are invented.

## 2. What is in it

**Heading:** What is in it

### Public data
Area boundaries, official statistics, postcodes and deprivation indices for all four nations. Every dataset shares one area code, so they join to each other and to your own data.

### Ready-made analyses
Five questions a charity asks of its own data, such as "Are we reaching people in the most deprived neighbourhoods?". Each gives totals, the working, the sources and what a person must check.

### A command line
Run an analysis on a spreadsheet without writing any Python.

### A connector for AI assistants
The same analyses and data, offered to an assistant such as Claude or ChatGPT. The assistant sees totals, never rows.

## 3. Try it

**Heading:** Try it

You need a tool called uv. These lines install the command, list the five analyses and run one on a spreadsheet of your own.

```
uv tool install --with pandas uk-open-data
uk-open-data analysis list
uk-open-data postcodes download
uk-open-data analysis run reach-deprivation clients.csv --column postcode="Client postcode"
```

Put your own file in place of `clients.csv`. The third line fetches a table of postcodes once, so they are looked up on your computer and none are sent out.

Link: Read the full guide (docs)

## 4. No code?

*Left out of the design drawn on 8 December. The owner cut the same kind of pointer to the products from the Open tools page twice that day ("just focus on tools in this page"), so the Project design is drawn without it. The owner approved the design without it ("yes looks good", 8 December).*

**Heading:** Do not code?

Kindtech Evidence runs the same analyses on a web page, for anyone with a spreadsheet. It is opening soon.

Link: About Kindtech Evidence

## 5. See it used

**Heading:** See it used

Five worked case studies follow projects that DataKind UK volunteers did with charities. Each runs in the browser with nothing to install.

- Smart Works: women's unemployment set against where the service reaches.
- Citizens Advice Lewisham: deprivation set against who uses the service.
- Sobus: mental health referrals of ethnic minority residents in Hammersmith and Fulham.
- Starlight: play in hospitals set against need across health regions.
- Material Focus: travel time to the nearest recycling point.

Link: Read the case studies (https://kindtechuk.github.io/uk-open-data/case-studies/)

## 6. Help build it

**Heading:** Help build it

The most useful contributions are a new data source or a worked analysis. Students and researchers are welcome. The licence is Apache-2.0.

Links: How to add a data source (docs) · How to add an analysis (docs)

## 7. Footer

Same as Home.
