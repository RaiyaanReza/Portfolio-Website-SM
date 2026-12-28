/**
 * The shape of every content file. The build stops, and names the file,
 * when something is missing or misspelled.
 */
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const site = defineCollection({
  loader: file('src/data/site.yaml'),
  schema: z.strictObject({
    name: z.string(),
    fullName: z.string(),
    tagline: z.string(),
    description: z.string(),
    email: z.email(),
    openTo: z.string(),
    cv: z.string(),
    nav: z.array(z.strictObject({ label: z.string(), href: z.string() })),
    links: z.array(z.strictObject({ label: z.string(), url: z.union([z.url(), z.literal('')]) })),
    home: z.strictObject({
      status: z.string(),
      headline: z.array(z.string()),
      circled: z.string(),
      intro: z.string(),
      buttons: z.array(z.strictObject({ label: z.string(), href: z.string() })),
      topics: z.array(
        z.strictObject({ label: z.string(), thread: z.enum(['small-models', 'grounded-retrieval', 'visual-reasoning']) }),
      ),
    }),
  }),
});

export const collections = { site };
