import { readFileSync } from "node:fs";

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { postMenus } from "./lib/post-menus";

const postMenuSlugs = postMenus.map((menu) => menu.slug) as [
  (typeof postMenus)[number]["slug"],
  ...(typeof postMenus)[number]["slug"][],
];

const postDate = z.iso
  .datetime({ offset: true, precision: 0 })
  .refine((value) => value.endsWith("+09:00"), "날짜는 한국 시간(+09:00)으로 적어 주세요.")
  .transform((value) => new Date(value));

const posts = defineCollection({
  loader: glob({
    base: "./posts",
    pattern: "**/*.mdx",
    generateId: ({ entry, base, data }) => {
      // Reject non-canonical filenames before glob can overwrite an existing ID.
      if (!/^[^/]+\/[^/]+\/main(?:-[a-z]{2})?\.mdx$/.test(entry)) {
        throw new Error("게시물 파일은 글 폴더 아래 main.mdx 또는 main-en.mdx로 작성하세요: " + entry);
      }

      // YAML converts unquoted timestamps to Date, losing their offset and
      // normalizing invalid calendar days. Validate their literal value too.
      if (data.date instanceof Date) {
        const source = readFileSync(new URL(entry, base), "utf8");
        const header = source.split(/^---\s*$/m, 2)[1];
        data.date = header?.match(/^date:[ \t]*(\S+)/m)?.[1];
      }
      return entry.replace(/(?:\/main)?\.mdx$/, "");
    },
  }),
  schema: ({ image }) => z
    .object({
      title: z.string().trim().min(1),
      summary: z.string().trim().min(1),
      date: postDate,
      menu: z.enum(postMenuSlugs),
      tags: z.array(z.string().trim().min(1)).default([]),
      contentLocale: z.enum(["ko", "en"]).default("ko"),
      draft: z.boolean().default(false),
      heroImage: image().optional(),
      heroAlt: z.string().trim().min(1).optional(),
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
