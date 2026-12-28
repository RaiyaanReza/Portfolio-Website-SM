import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getEntry } from 'astro:content';

/** The one entry of src/data/site.yaml. */
export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.yaml needs a top-level "site:" key.');
  // The CV buttons appear once the file is there, so none of them ever leads nowhere.
  const cvReady = existsSync(join(process.cwd(), 'public', entry.data.cv));
  return { ...entry.data, cvReady };
}
