import { defineCollection, z } from 'astro:content';

const wiki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    updatedAt: z.string(),
    readMinutes: z.number().default(5),
  }),
});

export const collections = { wiki };
