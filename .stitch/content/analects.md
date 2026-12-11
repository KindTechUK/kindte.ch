# Analects — draft words

Status: first draft by Claude, 8 December 2026. Not yet edited by the owner. Built the same day as `src/pages/open-tools/analects.astro`, which holds the words from now on. This file is the record of the draft.

The owner's answers to the points below (8 December 2026): the picture, "okay sure place holders for now"; the new section, "okay sure"; the three datasets, "they are not published yet but will be", so they stay out until they are published.

Design: Project (`.stitch/designs/project-desktop.png`, approved 8 December). No new Stitch design is needed.
Sources: the `analects` README, `docs/getting-started/install.md` and `CONTRIBUTING.md`, at commit 9137bbf. Every link below was opened on 8 December 2026.

For the owner to settle:
- **The picture.** There is no real picture of Analects yet. The draft uses the gold drawing from the Home tile, as decoration, with no caption. A screenshot can replace it later.
- **"The rules it keeps"** is a section the Project design does not have. It uses the same list card as "See it used", with numbers.
- **The three datasets** the README names as built with Analects (UK data centres, UK politicians, US data centres) are left out, because the README gives no address for them. Say where they are published and they go in "See it used".
- **The organisation profile** in `KindTechUK/.github`: settled. As published on 8 December 2026 it says "Analects" and "Early version", the same as the site. The local copy that said "Research graph" was out of date.

## Menu

Kindtech (wordmark) · About · Open tools (current section) · Product · Research · Contact

**Path above the heading:** Open tools › Analects

## 1. Opening

**Tag:** Early version

**Heading:** Analects

**Lead:** A research tool that keeps a source for every fact it records. Nothing is written from memory, and nothing is overwritten.

**Who it is for:** For researchers and policy teams. It runs from the command line and connects to an AI assistant.

**Buttons:** Read the docs (https://kindtechuk.github.io/analects/) · See the code on GitHub (https://github.com/KindTechUK/analects)

**Picture:** the gold drawing from the Home tile, until 11 December. Since then: what Analects printed in the UK data centres example (the command, its output and the two sentences under it), copied word for word from the top of the Analects README as published on 30 November 2026.

## 2. What it does

**Heading:** What it does

### A memory for your research
It tells you what is known, unchecked, disputed, out of date or missing. Your assistant researches that and writes back under the same rules, for you to review.

### Public sources, read politely
Planning portals and appeals in Scotland, England and Wales. The UK and Scottish parliaments. Companies House. The queue to join Great Britain's electricity grid. Epoch AI's list of data centres. Each value is quoted from its source.

### Whole groups, not samples
You say who belongs in a set. Analects finds who is missing from it, and the gaps in what you hold.

### Shared and published
Anyone can rebuild a shared dataset from its record. A set can be published as a website, and a hosted copy lets people sign in and work together.

## 3. The rules it keeps

**Heading:** The rules it keeps

1. Every value cites a source, the place in it, and the exact words.
2. The words must be in the saved copy of the source, or the entry is refused.
3. Nothing is overwritten. A correction is a new entry.
4. A name is not an identity. An uncertain match is a question for a person.
5. Every change waits for review, and is merged under your rules.
6. A conclusion is labelled as a conclusion, never stored as evidence.

## 4. Try it

**Heading:** Try it

You need a tool called uv, and Python 3.11 or newer. These lines install Analects, set it up under your name and check that its parts load.

```
uv tool install "git+https://github.com/KindTechUK/analects"
analects init --me <your-handle>
analects schema test
```

Put your own name in place of `<your-handle>`. Then connect your assistant. For Claude Code the line is `claude mcp add analects -- analects mcp`.

Link: Read your first research run (https://kindtechuk.github.io/analects/getting-started/first-research-run/)

## 5. See it used

**Heading:** See it used

Two worked investigations come with the code.

- UK data centres: a £3.9bn AI campus, checked against four primary sources.
- An MP's interests: one MP, five official sources.

Link: See the examples on GitHub (https://github.com/KindTechUK/analects/tree/main/examples)

## 6. Help build it

**Heading:** Help build it

Use it and tell us what broke: that is the most useful thing there is. The next most useful is a new source, such as a register, a planning portal or a parliament's open data. The licence is Apache-2.0.

Links: Read the contributing guide (https://github.com/KindTechUK/analects/blob/main/CONTRIBUTING.md) · How to research with an assistant (https://kindtechuk.github.io/analects/guides/research-with-an-agent/)

## 7. Footer

Same as Home.
