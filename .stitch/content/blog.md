# Blog — draft words

Status: first draft by Claude, 11 December 2026. Not yet edited by the owner. The design was drawn in Stitch the same day, from the request at the foot of this file, and the owner approved it: "yes it looks good". The page was built that day as `src/pages/blog/index.astro`, and holds the words now. This file is a record of the draft.

Design: Blog index (`.stitch/designs/blog-index-desktop.png`; approved on 11 December 2026).
Sources: `.stitch/SITE.md`, which holds the owner's line for this page ("Thinking pieces and event recaps") and for a post ("Author name, date, optional photos"). No post exists yet, so there are no post words to draw on.

The owner's answer of 11 December 2026, asked what the post cards in the design should say: "Stand-ins". Each card reads "Post title to come", with its kind, "Date to come" and "Author to come". Nothing is invented, as with "Name to come" on the About design. Real posts take their place when the page is built.

This draft marks its own weak points:

- **[check]** means Claude worked the line out. Say if it is wrong.

For the owner to settle:
- **The lead.** It is the owner's line for the page, turned into a sentence.
- **Two kinds of post,** each shown as a small tag on its card: "Thinking piece" and "Event recap". Say if there are others.
- **What a card shows:** the kind, the title, the date, the author, and one or two sentences. The newest post is a wide card with room for a photo. The rest sit three to a row and need no photo.
- **The title is the link.** The whole card can be pressed, as with the tiles on the Home page. There is no "Read more" link, because four links with the same words are hard to tell apart for someone using a screen reader.
- **The closing panel** reuses the words of the About page's "Work with us" panel. Say if the blog should end another way, or with nothing.
- **Blog in the menu.** The blog joins the menu when the first post exists (`SITE.md`). The draft puts it after Research and before the Contact button.
- **Not in the design:** a search box, a list of categories and a newsletter form. The site collects no email addresses. A feed that people can follow in a feed reader needs no address and no cookie; say if you want one, and it can be added when the page is built.

## Menu

Kindtech (wordmark) · About · Open tools · Product · Research · Blog (current page) · Contact (as the button)

## 1. Opening

**Heading:** Blog

**Lead:** Thinking pieces from Kindtech, and notes from events. **[check]**

## 2. The posts

**Heading:** Latest posts

Newest first. Four stand-in cards, so the design shows both kinds of card.

### The newest post: a wide card

A plain picture frame, three wide to two tall, where a photo can go. No photo in the design.

Tag: Event recap
**Title:** Post title to come
Small line: Date to come · Author to come
One or two sentences about the post, to come.

### Three more posts: three cards in a row, with no picture

Each card:

Tag: Thinking piece, Event recap, Thinking piece (in that order)
**Title:** Post title to come
Small line: Date to come · Author to come
One or two sentences about the post, to come.

## 3. Closing panel

**Heading:** Work with us

Tell us the question you cannot answer today, or the task that takes too long.

Button: Get in touch (to `/contact/`)

(The heading, the sentence and the button are the About page's own.)

## Footer

The site's own footer, as on every page.

## The request to Stitch

Sent on 11 December 2026, in project `11831542483353618723` with the design system "Luminous Craft", at desktop width:

> A "Blog" index page for the Kindtech website, desktop. Same floating pill menu and footer as the About screen in this project.
>
> 1. Menu: wordmark "Kindtech"; links About, Open tools, Product, Research, Blog (current); button "Contact".
>
> 2. Opening, left-aligned. h1 "Blog". Lead: "Thinking pieces from Kindtech, and notes from events."
>
> 3. h2 "Latest posts". Four post cards, newest first.
> First card, full width, in two columns. One side: a plain tinted picture frame, 3 to 2, holding a small image icon and no photo. Other side: a pill tag "Event recap", h3 "Post title to come", a small line "Date to come · Author to come", and text "One or two sentences about the post, to come."
> Then three smaller cards in a row, with no picture frame. Each: a pill tag, h3 "Post title to come", small line "Date to come · Author to come", text "One or two sentences about the post, to come." Their tags, in order: "Thinking piece", "Event recap", "Thinking piece". The two kinds of tag have different soft tints.
>
> 4. Panel. h2 "Work with us". "Tell us the question you cannot answer today, or the task that takes too long." Button "Get in touch".
>
> Text is navy (#0b1c30), on orange buttons too. No indigo, blue or mint.
>
> Use exactly these words. Add nothing else: no dates, names, photos, numbers, search box, list of categories or newsletter form.

The request went twice, with the same words. The first showed no screen in 32 minutes. The second was answered in 87 seconds with the screen now saved as the design.

## What came back

Checked on 11 December 2026:

- All 39 pieces of text match the request, in order. Nothing is invented: no date, name, number or photo.
- Headings are in order: "Blog", then "Latest posts" with the four post titles under it, then "Work with us".
- The page is light. Every text colour passes WCAG AA; the lowest is 5.87 to 1. The words on the orange buttons are dark (6.11 to 1).
- The picture frame is three wide to two tall, with a small icon in it and no photo.
- The two kinds of tag have two warm tints: pale gold for "Event recap" and soft peach for "Thinking piece". The words say which is which, so the colour is not the only sign.
- **One fault:** some text is under the 14px rule. The tags are 11px, the "Date to come · Author to come" lines are 13px, and the footer is 12px and 13px. The built page will use the site's own sizes (14px for tags, 15px for small text) and its own footer, as on the other pages.
- The design shows Blog in the menu and in the footer. On the site it joins both only when the first post exists.

The built page keeps to all of this. Its tags and date lines are 14px, Blog is in neither the menu nor the footer, and nothing links to the page. The sentences in a card are in the softer text colour, as on the site's other cards. No card links anywhere, because no post has a page yet.

Two changes the owner asked for on seeing the built page, 11 December 2026:

- "the spacing a bit odd". Asked which part, the owner chose the gap above "Latest posts". It is now 48px on a wide screen, where the design has about 80px.
- "not sure I want the CTA to highlight contact us - would just be good to have it as a normal tab". Contact in the menu is now a plain link on every page, not an orange button. The "Get in touch" button in the closing panel is unchanged.

Stitch offered three next steps: "Create a Blog post detail page", "Adjust the tag tint colours" and "Create a mobile version of the Blog page". The blog post design is next on the list. Phone width is worked out in the browser, not in Stitch.
