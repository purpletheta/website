import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://purpletheta.com',
  base: '/',
  integrations: [sitemap()],
  // Enables textbook-style LaTeX math formulas ($a^2$ and $$...$$) inside Markdown files
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
