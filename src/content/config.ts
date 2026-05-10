import { defineCollection, z } from 'astro:content';

const ufoCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    location: z.string(),
    reportId: z.string()
  })
});

export const collections = {
  ufo: ufoCollection
};
