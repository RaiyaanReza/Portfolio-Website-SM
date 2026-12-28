import { getEntry } from 'astro:content';

/** The one entry of src/data/site.yaml. */
export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.yaml needs a top-level "site:" key.');
  return entry.data;
}

/** Each research thread has one colour, used wherever the thread appears. */
export const threadColour = {
  'small-models': 'var(--rose)',
  'grounded-retrieval': 'var(--teal)',
  'visual-reasoning': 'var(--amber)',
} as const;
