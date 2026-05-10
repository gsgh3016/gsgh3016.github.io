import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://gsgh3016.github.io",
  integrations: [mdx()],
});
