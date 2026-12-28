/** Helpers for the facts on the Home, Experience and About pages. */
import { getCollection, getEntry } from 'astro:content';

function found<T>(entry: T | undefined, name: string): T {
  if (!entry) throw new Error(`src/data/${name}.yaml needs a top-level "${name}:" key.`);
  return entry;
}

export const getAbout = async () => found(await getEntry('about', 'about'), 'about').data;
export const getSkills = async () => found(await getEntry('skills', 'skills'), 'skills').data.groups;
export const getEducation = async () => found(await getEntry('education', 'education'), 'education').data.items;
export const getAwards = async () => found(await getEntry('awards', 'awards'), 'awards').data.items;

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-09" as "Sep 2026". */
export const monthLabel = (month: string) => `${months[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`;

/** Roles, newest first. Ones with the same dates keep the order of the file. */
export async function getRoles() {
  const { roles } = found(await getEntry('experience', 'experience'), 'experience').data;
  const end = (to: string) => (to === 'now' ? '9999' : to);
  return roles
    .map((role) => ({
      ...role,
      when: `${monthLabel(role.from)} to ${role.to === 'now' ? 'now' : monthLabel(role.to)}`,
    }))
    .sort((a, b) => b.from.localeCompare(a.from) || end(b.to).localeCompare(end(a.to)));
}

/** The "What I build" cards, with their links looked up in the paper they belong to. */
export async function getBuilds() {
  const { items } = found(await getEntry('builds', 'builds'), 'builds').data;
  const papers = await getCollection('papers');

  return items.map((build) => {
    const paper = papers.find((entry) => entry.id === build.paper);
    if (build.paper && !paper) throw new Error(`src/data/builds.yaml: there is no paper folder "${build.paper}".`);
    const published = paper && (import.meta.env.DEV || !paper.data.draft);

    return {
      ...build,
      story: published ? `/research/${paper.id}/` : undefined,
      buttons: build.buttons.map((button) => {
        const url = button.url ?? paper?.data.links.find((link) => link.label === button.link)?.url;
        if (!url) {
          throw new Error(
            `src/data/builds.yaml: "${button.link}" is not the name of a link in ${paper ? `src/content/papers/${paper.id}/index.md` : 'a paper; add "paper:"'}.`,
          );
        }
        return { text: button.text, url };
      }),
    };
  });
}
