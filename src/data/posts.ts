/*
  The blog's posts, ready to show. Posts are kept as Markdown files: src/content.config.ts.

  Stand-ins. Until there is a real post, four stand-in posts (src/content/blog/stand-in-*.md)
  hold the words of the two blog designs, so both pages can be seen as they were approved.
  A stand-in has no date, author or photo: it shows "Date to come", "Author to come" and a
  plain frame where a photo goes. While every post is a stand-in, Blog stays out of the menu
  and the footer, and the blog does not go live (.stitch/SITE.md, section 5). With the first
  real post the stand-in files are deleted; the build stops until they are.
*/
import type { ImageMetadata } from "astro";
import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";
import { address } from "./site";

export interface Post {
  /** The post's file, for drawing its words on its own page. */
  entry: CollectionEntry<"blog">;
  /** The post's own page. */
  href: string;
  kind: "Thinking piece" | "Event recap";
  title: string;
  /** One or two sentences about the post. */
  summary: string;
  /** The date as the reader sees it, such as "11 December 2026". */
  date: string;
  /** The same date for a machine, such as "2026-12-11". A stand-in has none. */
  dateTime?: string;
  author: string;
  photo?: { src: ImageMetadata; alt: string };
  /** The line under the photo on the post's page. */
  caption?: string;
  standIn: boolean;
}

/* A date in a post's file has no time of day, so it is read and written in UTC and never slips a day. */
const inWords = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function ready(entry: CollectionEntry<"blog">): Post {
  const { kind, title, summary, date, author, photo, photoAlt, photoCaption, standIn } = entry.data;
  return {
    entry,
    href: `${address.blog}${entry.id}/`,
    kind,
    title,
    summary,
    /* Non-breaking spaces, so the date stays on one line (rule 2 in section 8 of .stitch/DESIGN.md). */
    date: date ? inWords.format(date).replaceAll(" ", "\u00a0") : "Date to come",
    dateTime: date?.toISOString().slice(0, 10),
    author: author ?? "Author to come",
    photo: photo && photoAlt ? { src: photo, alt: photoAlt } : undefined,
    caption: photoCaption,
    standIn,
  };
}

/** Every post, newest first. Stand-ins have no date, so they keep the order of their file names. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection("blog");
  const standIns = entries.filter((entry) => entry.data.standIn);
  const real = entries.filter((entry) => !entry.data.standIn);

  if (entries.length === 0) {
    throw new Error('The blog has no posts, so its pages would be empty. Add a post to src/content/blog/: see "Adding a blog post" in AGENTS.md.');
  }

  if (real.length > 0 && standIns.length > 0) {
    const files = standIns.map((entry) => `src/content/blog/${entry.id}.md`).join(", ");
    throw new Error(
      `The blog has a real post now, so the stand-in posts must go. Delete ${files}. Then update the expected values of "8. The blog" in tests/site.test.mjs.`,
    );
  }

  const ordered =
    real.length > 0
      ? real.sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime() || a.data.title.localeCompare(b.data.title))
      : standIns.sort((a, b) => a.id.localeCompare(b.id));
  return ordered.map(ready);
}

/**
  The links of the menu or the footer. Once a real post exists, Blog joins them after Research
  (.stitch/SITE.md, section 3).
*/
export async function withBlog<Link extends { label: string; href: string }>(
  links: readonly Link[],
): Promise<{ label: string; href: string }[]> {
  const open = (await getPosts()).some((post) => !post.standIn);
  if (!open) return [...links];
  const afterResearch = links.findIndex((link) => link.href === address.research) + 1;
  return [...links.slice(0, afterResearch), { label: "Blog", href: address.blog }, ...links.slice(afterResearch)];
}
