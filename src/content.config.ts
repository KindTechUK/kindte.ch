/*
  Where blog posts are kept: one Markdown file for each post, in src/content/blog/.
  The file's name is the post's address: my-first-post.md is served at /blog/my-first-post/.
  The top of the file gives the details below; the rest of the file is the post.
  How to add a post: AGENTS.md, "Adding a blog post".
*/
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z
      .object({
        kind: z.enum(["Thinking piece", "Event recap"]),
        title: z.string().min(1),
        /** One or two sentences about the post, for its card and for search results. */
        summary: z.string().min(1),
        /** Written as 2026-12-11. */
        date: z.coerce.date().optional(),
        author: z.string().min(1).optional(),
        /** A photo file beside the post, such as ./my-first-post.jpg. */
        photo: image().optional(),
        /** What the photo shows, for a reader who cannot see it. */
        photoAlt: z.string().min(1).optional(),
        /** The line under the photo on the post's page. */
        photoCaption: z.string().min(1).optional(),
        /** True only on a stand-in post, which has no date, author or photo. The rules for stand-ins: src/data/posts.ts. */
        standIn: z.boolean().default(false),
      })
      .refine((post) => post.standIn || post.date !== undefined, {
        path: ["date"],
        message: "A post needs a date, written as 2026-12-11.",
      })
      .refine((post) => post.standIn || post.author !== undefined, {
        path: ["author"],
        message: "A post needs an author.",
      })
      .refine((post) => post.photo === undefined || post.photoAlt !== undefined, {
        path: ["photoAlt"],
        message: 'A photo needs alt text. Say what it shows in "photoAlt".',
      })
      .refine((post) => post.standIn || post.photoCaption === undefined || post.photo !== undefined, {
        path: ["photoCaption"],
        message: 'A caption needs a photo. Add "photo", or take "photoCaption" out.',
      }),
});

export const collections = { blog };
