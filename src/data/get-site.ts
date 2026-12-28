import { getEntry } from 'astro:content';

/** The one entry of src/data/site.yaml. */
export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.yaml needs a top-level "site:" key.');
  return entry.data;
}
