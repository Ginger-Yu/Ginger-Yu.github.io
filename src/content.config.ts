import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('思考与笔记'),
    /** 供文章顶部「核心速览」及 GEO / llms.txt 摘要引用 */
    takeaways: z.array(z.string()).default([]),
    /** 是否推荐到首页与精选 */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    /** 标注可同步的分发渠道，方便 Obsidian 写作管理 */
    channels: z.array(z.string()).default(['个人博客']),
  }),
});

export const collections = { blog };
