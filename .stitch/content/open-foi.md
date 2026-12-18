# open-foi — draft words

Status: first draft by Claude, 8 December 2026. Not yet edited by the owner. Built the same day as `src/pages/open-tools/open-foi.astro`, which holds the words from now on. This file is the record of the draft.

The owner's answers to the points below (8 December 2026): the picture, "okay sure place holders for now"; "Use it with care" in place of "See it used", "okay sure". The example search and the contributing guide were not answered, so the page keeps the draft's choices.

Design: Project (`.stitch/designs/project-desktop.png`, approved 8 December). No new Stitch design is needed.
Sources: the `open-foi` README at commit 766260e. Every link below was opened on 8 December 2026.

For the owner to settle:
- **The picture.** The draft uses the gold drawing from the Home tile, as decoration, with no caption.
- **"Use it with care"** takes the place of "See it used", because no use of open-foi is on record. It uses the same panel as "Help build it".
- **The example search.** The README's own example is "ESEA hate crimes" (East and Southeast Asian). The draft uses the README's "NHS funding" and "police" examples in the commands instead. Say if you want the ESEA one shown.
- **No contributing guide** sits in the open-foi repository, so the page links to the shared one.

## Menu

Kindtech (wordmark) · About · Open tools (current section) · Product · Research · Contact

**Path above the heading:** Open tools › open-foi

## 1. Opening

**Tag:** Use it today

**Heading:** open-foi

**Lead:** Search Freedom of Information requests on WhatDoTheyKnow from the command line, and save what you find.

**Who it is for:** For researchers and campaigners who code.

**Buttons:** See the code on GitHub (https://github.com/KindTechUK/open-foi) · Read how to use it (https://github.com/KindTechUK/open-foi#quick-start)

**Picture:** the gold drawing from the Home tile, until 11 December. Since then: the start of what open-foi printed on 29 November 2026 for a search for "hate crime" requests to Essex Police, copied word for word from the top of the open-foi README as published on 30 November 2026. The example is the README's own; the owner has not yet said whether it is the one to lead the page with.

## 2. What it does

**Heading:** What it does

### Search with filters
Narrow a search by the status of a request, the public body it went to, the kind of file in the reply, or a tag.

### The story of each request
Each request comes with its timeline: when it was sent, when it was answered, and the days in between.

### Save what you find
As JSON, CSV or plain text.

### Works with an AI assistant
The JSON output works with Claude Code, jq and other tools.

## 3. Try it

**Heading:** Try it

You need a tool called uv, and Python 3.11 or newer. These lines install open-foi, search for requests to one public body, and find the names of public bodies.

```
uv tool install "git+https://github.com/KindTechUK/open-foi"
foi search "NHS funding" --authority department_of_health_and_social_care
foi authorities --search "police"
```

Each result gives the address of the request on WhatDoTheyKnow. Open it in your browser to read the letters and download any attachments.

Link: Read how to use it (https://github.com/KindTechUK/open-foi#quick-start)

## 4. Use it with care

**Heading:** Use it with care

WhatDoTheyKnow is run by mySociety, a UK charity. open-foi reads only what is already public there, and waits a second between requests so it does not strain the service. If you plan a large or frequent search, speak to mySociety first.

Link: About mySociety (https://www.mysociety.org/)

## 5. Help build it

**Heading:** Help build it

open-foi is open source, under the Apache-2.0 licence. Tell us what broke or what is missing, or send a fix.

Links: Report a problem on GitHub (https://github.com/KindTechUK/open-foi/issues) · Read the contributing guide (https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)

## 6. Footer

Same as Home.
