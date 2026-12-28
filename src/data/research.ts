/** Helpers that read the papers and threads for every page that shows them. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Paper = CollectionEntry<'papers'>;
export type Thread = CollectionEntry<'threads'>['data'] & { id: string; css: string };

export const statusLabel: Record<Paper['data']['status'], string> = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  preprint: 'Preprint',
};

/** Threads in their fixed order, each with its colour as a CSS value. */
export async function getThreads(): Promise<Thread[]> {
  const entries = await getCollection('threads');
  return entries
    .map((entry) => ({ ...entry.data, id: entry.id, css: `var(--${entry.data.colour})` }))
    .sort((a, b) => a.order - b.order);
}

export async function threadById(id: string, where: string): Promise<Thread> {
  const thread = (await getThreads()).find((t) => t.id === id);
  if (!thread) throw new Error(`${where}: thread "${id}" is not in src/data/threads.yaml`);
  return thread;
}

/** Papers in the order they are listed. Drafts show while editing, never on the built site. */
export async function getPapers(): Promise<(Paper & { thread: Thread })[]> {
  const papers = await getCollection('papers', ({ data }) => import.meta.env.DEV || !data.draft);
  const withThreads = await Promise.all(
    papers.map(async (paper) => ({
      ...paper,
      thread: await threadById(paper.data.thread, `src/content/papers/${paper.id}/index.md`),
    })),
  );
  return withThreads.sort((a, b) => a.data.order - b.data.order);
}

const ordinals = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

/** "Second author", or nothing if the name is not in the list. */
export function authorPlace(authors: string[], owner: string): string | undefined {
  const at = authors.indexOf(owner);
  if (at < 0) return undefined;
  return ordinals[at] ? `${ordinals[at]} author` : 'Co-author';
}

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

export const inWords = (n: number) => words[n] ?? String(n);
