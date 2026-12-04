import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * 基础学科知识库：一章一个 index.md。
 * 路径：src/content/notes/<科目>/<章节>/index.md
 */
const notes = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    subject: z.string(),
    slug: z.string(),
    chapter: z.string().optional(),
    order: z.number(),
    summary: z.string(),
    importance: z.enum(['core', 'common', 'aware']).default('common'),
    minutes: z.number().optional(),
    tags: z.array(z.string()).default([]),
    updated: z.coerce.date().optional(),
    source: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
