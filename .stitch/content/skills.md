# Skills for AI assistants — draft words

Status: first draft by Claude, 8 December 2026. Not yet edited by the owner. **Held back: the owner said on 8 December 2026 "hold this page back till we have more". Do not build this page until the owner says so.** Until then the site's links to the skills go to the code on GitHub.
Design: Project (`.stitch/designs/project-desktop.png`, approved 8 December). No new Stitch design is needed.
Sources: the `plugins` README at commit d31d7ea. Every link below was opened on 8 December 2026.

For the owner to settle:
- **Only one skill exists, and it is a draft.** The README says so, and the page says so plainly. Say if you would rather wait to publish this page.
- **The picture.** The draft uses the gold drawing from the Home tile, as decoration, with no caption.
- **"How far to trust a skill"** takes the place of "See it used", because no charity's use is on record yet. It uses the same list card.
- **"The Kindtech connector"** is named in the README as the other way to run the skill. The draft leaves it out because the site has nothing to link it to.
- **This page and the plugins product.** The Product page will list "Plugins for AI assistants" from the same repository. This page does not mention it, following your cuts on Open tools.

## Menu

Kindtech (wordmark) · About · Open tools (current section) · Product · Research · Contact

**Path above the heading:** Open tools › Skills for AI assistants

## 1. Opening

**Tag:** Early version

**Heading:** Skills for AI assistants

**Lead:** Skills that bring UK charity know-how and UK open data into the assistant you already use. Each one is tested against the assistant alone.

**Who it is for:** For anyone who uses an AI assistant. One skill so far, and it is a draft.

**Buttons:** See the skills on GitHub (https://github.com/KindTechUK/plugins) · Read the first skill (https://github.com/KindTechUK/plugins/tree/main/plugins/uk-open-data/skills/local-need-evidence)

**Picture:** the gold drawing from the Home tile. Decoration only.

## 2. What is in it

**Heading:** What is in it

### The first skill
Evidence of local need and reach. It helps you write the evidence of local need for a grant application, using UK open data. It is a draft: nothing is promised yet.

### Written for UK charities
Most skill libraries for charities are written for the United States. This one is written for charities in the UK.

### Tested before it ships
A skill only ships once its tests show that it helps. It is retired when the assistant passes those tests without it.

### What a skill will not do
Invent a figure, a beneficiary, a quote or a funder. Give a number without its source. Work from a record about one person: figures are worked out in code, and the assistant sees totals only.

## 3. Try it

**Heading:** Try it

In Claude Code, these two lines add the skills. The first skill also needs the `uk-open-data` command.

```
/plugin marketplace add KindTechUK/plugins
/plugin install uk-open-data@kindtech
```

Then ask for what you need in your own words, for example "help me write the evidence of local need for our grant application". In another assistant that reads skills, copy the skill's folder into its skills folder.

Link: About the UK open data package (/open-tools/uk-open-data/)

## 4. How far to trust a skill

**Heading:** How far to trust a skill

Every skill carries a label. Each also says how much checking its output needs, and ends by telling you what a person must check.

- Sandbox: a draft. Nothing is promised.
- Tested: its tests beat the assistant alone, it has a named owner, and a charity has tried it on a real task.
- Maintained: its tests are run again on each new model, and a person has reviewed it in the last six months.

## 5. Help build it

**Heading:** Help build it

You do not need to write code to help. If you work at a charity, the most useful thing is to describe a task you wish your assistant did better. The licence is Apache-2.0.

Links: Describe a task on GitHub (https://github.com/KindTechUK/plugins/issues) · Read the contributing guide (https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)

## 6. Footer

Same as Home.
