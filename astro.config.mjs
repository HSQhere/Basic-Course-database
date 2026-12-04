import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkObsidianTasks from './src/plugins/remark-obsidian-tasks.mjs';
import remarkHeadingMath from './src/plugins/remark-heading-math.mjs';
import remarkParensMath from './src/plugins/remark-parens-math.mjs';
import remarkStandaloneMath from './src/plugins/remark-standalone-math.mjs';
import remarkCallouts from './src/plugins/remark-callouts.mjs';
import rehypeResponsiveMarkdownImages from './src/plugins/rehype-responsive-markdown-images.mjs';

/**
 * GitHub Pages 项目站点：https://hsqhere.github.io/Basic-Course-database/
 * base 必须和仓库名一致，否则 CSS/JS 会 404。
 */
export default defineConfig({
  site: 'https://hsqhere.github.io',
  base: '/Basic-Course-database',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkParensMath, remarkStandaloneMath, remarkHeadingMath, remarkObsidianTasks, remarkCallouts],
      rehypePlugins: [
        [rehypeKatex, { strict: false, throwOnError: false }],
        rehypeResponsiveMarkdownImages,
      ],
    }),
    shikiConfig: { theme: 'github-light', wrap: true },
  },
  vite: {
    build: { assetsInlineLimit: 2048 },
  },
});
