import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";
import { rehypePostAssets } from "./src/lib/rehype-post-assets.mjs";
import { rehypePostLayout } from "./src/lib/rehype-post-layout.mjs";

export default defineConfig({
  site: "https://gsgh3016.github.io",
  integrations: [mdx({ rehypePlugins: [rehypePostAssets, rehypePostLayout] })],
});
