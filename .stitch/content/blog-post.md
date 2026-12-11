# Blog post — draft words

Status: first draft by Claude, 11 December 2026. Not yet edited by the owner. The design was drawn in Stitch the same day, from the request at the foot of this file. The owner approved it: "good to build from". The page was built the same day as `src/pages/blog/[id].astro`. The words now live in the posts' files in `src/content/blog/`, and this file is a record of the draft.

Design: Blog post (`.stitch/designs/blog-post-desktop.png`; approved on 11 December 2026).
Sources: `.stitch/SITE.md`, which holds the owner's line for a post ("Author name, date, optional photos"), and the Blog page (`.stitch/content/blog.md`), whose cards a post page reuses. No post exists yet, so there are no post words to draw on.

The owner's answer of 11 December 2026, asked whether to draw this design and with what words: "Yes, with stand-ins". Every line of the post says what will go there, as on the Blog page. Nothing is invented. A real post takes the stand-ins' place when the page is built.

For the owner to settle:
- **The path at the top:** "Blog", then the post's title, as on a project page. "Blog" is the link back to all posts.
- **What a post can hold:** paragraphs, headings, a bulleted list, a quote with who said it, and photos with a caption under each. Say if posts need anything else, such as a table or a video.
- **Photos.** Each photo has a caption a reader can see, and alt text for a reader who cannot see the photo. Both are written with the post. A post with no photo has no frame.
- **Quotes** are real ones only, with who said them (rule 4 in `AGENTS.md`).
- **The end of a post:** "More posts", with three cards as on the Blog page. There is no "Work with us" panel here. Say if a post should end another way.
- **Not in the design:** share buttons, comments, a card about the author and a newsletter form. The site sets no cookies and collects no email addresses.
- **Blog in the menu.** The design shows Blog in the menu, marked as the part of the site the reader is in. On the site Blog joins the menu when the first post exists. Contact is a plain link, as the owner chose on 11 December.

## Menu

Kindtech (wordmark) · About · Open tools · Product · Research · Blog (the part of the site the reader is in) · Contact. Every item is a plain link.

## 1. The top of the post

One column in the middle of the page, about as wide as a comfortable line of text.

Path: Blog (a link to `/blog/`) › Post title to come

Tag: Event recap
**Heading:** Post title to come
Small line: Date to come · Author to come

A plain picture frame, three wide to two tall, where a photo can go. No photo in the design.
Caption: Caption for the photo, to come.

## 2. The post

In the same column, as plain text.

The first paragraph of the post, to come. It says what the post is about, in two or three plain sentences.

**Heading inside the post:** A heading inside the post

A paragraph under the heading, to come. Most paragraphs run to three or four sentences, so this one is a little longer to show how a full paragraph sits on the page.

- A first point, to come
- A second point, to come
- A third point, to come

Quote: A sentence quoted from a speaker or a source, to come.
Under it: Who said it, to come

A closing paragraph, to come.

## 3. More posts

**Heading:** More posts

Three cards in a row, as on the Blog page.

Tag: Thinking piece, Event recap, Thinking piece (in that order)
**Title:** Post title to come
Small line: Date to come · Author to come
One or two sentences about the post, to come.

## Footer

The site's own footer, as on every page.

## The request to Stitch

Sent on 11 December 2026, in project `11831542483353618723` with the design system "Luminous Craft", at desktop width:

> A "Blog post" page for the Kindtech website, desktop. Same floating pill menu, post cards and footer as the Kindtech Blog Page screen in this project.
>
> 1. Menu: wordmark "Kindtech"; links About, Open tools, Product, Research, Blog (current), Contact. Contact is a plain link like the others. No button in the menu.
>
> 2. One centred text column, about 700px wide, for parts 2 and 3. A small path: "Blog" (a link), then "Post title to come". A pill tag "Event recap". h1 "Post title to come". A small line "Date to come · Author to come". Then a plain tinted picture frame, 3 to 2, holding a small image icon and no photo, with a small caption under it: "Caption for the photo, to come."
>
> 3. The post, in the same column, as plain text with no card around it.
> Paragraph: "The first paragraph of the post, to come. It says what the post is about, in two or three plain sentences."
> h2 "A heading inside the post".
> Paragraph: "A paragraph under the heading, to come. Most paragraphs run to three or four sentences, so this one is a little longer to show how a full paragraph sits on the page."
> Bulleted list: "A first point, to come", "A second point, to come", "A third point, to come".
> A quote set apart by a line down its left side: "A sentence quoted from a speaker or a source, to come." Under it, small: "Who said it, to come".
> Paragraph: "A closing paragraph, to come."
>
> 4. Full page width. h2 "More posts". Three post cards in a row, as on the Blog page. Each: a pill tag, h3 "Post title to come", small line "Date to come · Author to come", text "One or two sentences about the post, to come." Tags in order: "Thinking piece", "Event recap", "Thinking piece".
>
> Text is navy (#0b1c30). No indigo, blue or mint. Use exactly these words. Add nothing else: no dates, names, photos, numbers, share buttons, comments, author card or newsletter form.

## What came back

Checked on 11 December 2026. One request was sent, and Stitch answered in 72 seconds.

- All 46 pieces of text match the request, in order. Nothing is invented: no date, name, number or photo.
- Headings are in order: the post's title, then "A heading inside the post", then "More posts" with the three post titles under it.
- The menu has no button. Contact is a plain link, and Blog is marked as the part of the site the reader is in.
- The page is light. Every text colour passes WCAG AA; the lowest is 5.87 to 1.
- The post is one column about 700px wide, in the middle of the page. Its first paragraph is larger (18px) than the rest (15px).
- The quote has an orange line down its left side, with who said it in smaller text under it.
- **Two faults.** Some text is under the 14px rule: the tags are 11px; the path, the date lines, the caption and "Who said it" are 13px; the footer is 12px and 13px. And the icon in the picture frame is too faint (2.46 to 1, where a drawing needs 3). The built page will use the site's own sizes, footer and frame, as the Blog page does.

Stitch offered three next steps: "Adjust spacing or typography in the article column", "Create a mobile version of the Blog Post Page" and "Update the Blog Page to link to this post layout". Phone width is worked out in the browser, not in Stitch.

## What was built

Built on 11 December 2026, after the owner approved the plan for the build. With the built pages open in Chrome, and told of the points below, the owner wrote "looks good" the same day.

- **Where posts are kept.** Each post is one Markdown file in `src/content/blog/`. The file's name is the post's address. The top of the file gives the kind, the title, one or two sentences for the card, the date and the author, and a photo with its alt text and caption if there is one. The rest of the file is the post.
- **Stand-ins.** Four stand-in posts hold the designs' words. The first has the whole stand-in post from this file. The other three say only "The post, to come." (Claude's words, for the owner to read). They are deleted with the first real post.
- **Each card links to its post.** The title is the link, and the whole card is the target.
- **"More posts"** shows up to three other posts, newest first. It is left out when there are no others.
- **Blog in the menu.** Blog joins the menu and the footer by itself once a real post exists. Until then a stand-in post can be reached only from the Blog page, which nothing links to.
- **Where the built page differs from the design:** the small text is 14px; the icon in the empty frame is the darker one from the Blog page; in the path the post's own title is darker and heavier, as on a project page; and Blog is not in the menu while every post is a stand-in.
- **Not built:** a feed, captions for pictures inside a post, styles for tables, code and video, pages for kinds or authors, and more than one page of posts.
