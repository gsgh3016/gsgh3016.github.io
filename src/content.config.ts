import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { postMenus } from "./lib/post-menus";

const postMenuSlugs = postMenus.map((menu) => menu.slug) as [
  (typeof postMenus)[number]["slug"],
  ...(typeof postMenus)[number]["slug"][],
];

const posts = defineCollection({
  loader: glob({
    base: "./posts",
    pattern: "**/*.mdx",
    generateId: ({ entry }) => {
      const id = entry.replace(/\.mdx$/i, "");

      return id.replace(/\/main$/i, "");
    },
  }),
  schema: z
    .object({
      title: z.string().min(1),
      summary: z.string().min(1),
      date: z.coerce.date(),
      menu: z.enum(postMenuSlugs),
      tags: z.array(z.string().min(1)).default([]),
      contentLocale: z.enum(["ko", "en"]).default("ko"),
      draft: z.boolean().default(false),
      heroImage: z.string().optional(),
      heroAlt: z.string().optional(),
    })
    .superRefine((data, context) => {
      if (data.heroImage && !data.heroAlt) {
        context.addIssue({
          code: "custom",
          path: ["heroAlt"],
          message: "heroImage를 쓰면 heroAlt도 함께 적어야 합니다.",
        });
      }
    }),
});

export const collections = {
  posts,
};
