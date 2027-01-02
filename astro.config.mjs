// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";

import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// https://astro.build/config
export default defineConfig({
  site: "https://spotchi.github.io",
  // The site used to live under /site/: keep old links working.
  redirects: {
    "/site": "/",
    "/site/about": "/about/",
    "/site/ontology": "/ontology/",
    "/site/blog": "/blog/",
    "/site/blog/[...slug]": "/blog/[...slug]",
    "/site/datasets": "/datasets/",
    "/site/datasets/[...slug]": "/datasets/[...slug]",
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});
