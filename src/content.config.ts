/**
 * The shape of every content file. The build stops, and names the file,
 * when something is missing or misspelled.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** The words a paper's "status" may use. The labels are in src/data/research.ts. */
const statuses = ['published', 'accepted', 'under-review', 'preprint'] as const;

const colour = z.enum(['rose', 'teal', 'amber', 'violet']);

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
      topics: z.array(z.strictObject({ label: z.string(), thread: z.string() })),
    }),
  }),
});

const threads = defineCollection({
  loader: file('src/data/threads.yaml'),
  schema: z.strictObject({
    order: z.number(),
    name: z.string(),
    question: z.string(),
    methods: z.array(z.string()),
    colour,
  }),
});

/* The facts on the Home, Experience and About pages. Each file holds one list, in the order shown. */
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Write a month as year-month in quotes, such as "2026-09".');

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.strictObject({
    roles: z.array(
      z.strictObject({
        title: z.string(),
        where: z.string(),
        from: month,
        to: z.union([z.literal('now'), month], { error: 'Write "now", or a year-month in quotes such as "2026-02".' }),
        detail: z.string().default(''),
        home: z.strictObject({ title: z.string(), where: z.string() }).optional(),
      }),
    ),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.strictObject({
    items: z.array(z.strictObject({ title: z.string(), where: z.string(), when: z.string() })),
  }),
});

const awards = defineCollection({
  loader: file('src/data/awards.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      items: z.array(
        z.strictObject({ title: z.string(), short: z.string(), text: z.string(), colour, photo: image().optional() }),
      ),
    }),
});

const about = defineCollection({
  loader: file('src/data/about.yaml'),
  schema: z.strictObject({
    kicker: z.string(),
    title: z.string(),
    bio: z.array(z.string()).min(1),
    next: z.string(),
    lookingFor: z.string(),
    languages: z.string(),
  }),
});

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z.strictObject({
    groups: z.array(z.strictObject({ name: z.string(), colour, items: z.array(z.string()).min(1) })),
  }),
});

const builds = defineCollection({
  loader: file('src/data/builds.yaml'),
  schema: z.strictObject({
    items: z.array(
      z.strictObject({
        eyebrow: z.string(),
        title: z.string(),
        line: z.string(),
        paper: z.string().optional(),
        buttons: z.array(
          z
            .strictObject({ text: z.string(), link: z.string().optional(), url: z.url().optional() })
            .refine((button) => (button.link === undefined) !== (button.url === undefined), {
              message: 'Each button needs either "url", or "link" with the name of a link in the paper.',
            }),
        ),
        flow: z.tuple([z.string(), z.string(), z.string(), z.string()]).optional(),
      }),
    ),
  }),
});

/* The five kinds of "Try it" demo. Each has its own component in components/demos/. */
const heading = z.string();
const demo = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('parts'),
    heading,
    label: z.string(),
    question: z.string(),
    parts: z.array(z.strictObject({ name: z.string(), answer: z.string() })).min(2),
    note: z.string(),
  }),
  z.strictObject({
    kind: z.literal('compare-bars'),
    heading,
    choices: z.array(z.strictObject({ name: z.string(), values: z.array(z.string()) })).min(2),
    bars: z.array(z.strictObject({ label: z.string(), colour: z.enum(['thread', 'violet']) })).min(2),
    note: z.string(),
  }),
  z.strictObject({
    kind: z.literal('record-views'),
    heading,
    name: z.string(),
    chunks: z.strictObject({ tab: z.string(), missing: z.string(), note: z.string() }),
    whole: z.strictObject({ tab: z.string(), note: z.string() }),
    fields: z.strictObject({ tab: z.string(), nameField: z.string(), otherFields: z.array(z.string()), note: z.string() }),
  }),
  z.strictObject({
    kind: z.literal('walkthrough'),
    heading,
    user: z.string(),
    system: z.string(),
    // Each step adds one or more lines to the chat.
    steps: z
      .array(
        z
          .array(
            z
              .strictObject({
                user: z.string().optional(),
                system: z.string().optional(),
                check: z.string().optional(),
                gloss: z.string().optional(),
                stop: z.boolean().optional(),
              })
              .refine((line) => [line.user, line.system, line.check].filter((v) => v !== undefined).length === 1, {
                message: 'Each line needs exactly one of "user", "system" or "check".',
              }),
          )
          .min(1),
      )
      .min(2),
  }),
  z.strictObject({
    kind: z.literal('versions'),
    heading,
    description: z.string(),
    note: z.string(),
  }),
]);

const results = z
  .strictObject({
    caption: z.string().optional(),
    columns: z.array(z.string()).min(2).optional(),
    rows: z
      .array(
        z.strictObject({
          label: z.string(),
          values: z.array(z.string()),
          chartLabel: z.string().optional(),
          chartMax: z.number().positive().optional(),
        }),
      )
      .optional(),
    chart: z
      .strictObject({
        max: z.number().positive(),
        series: z.array(z.string()).optional(),
        colours: z.array(z.enum(['muted', 'thread', 'violet', 'rose', 'teal', 'amber'])),
      })
      .optional(),
    tiles: z.array(z.strictObject({ number: z.string(), text: z.string() })).optional(),
    notes: z.array(z.string()).optional(),
  })
  .superRefine((value, context) => {
    const report = (message: string) => context.addIssue({ code: 'custom', message });
    if (!value.tiles && !(value.columns && value.rows)) report('Give either "tiles", or "columns" and "rows".');
    for (const row of value.rows ?? []) {
      if (value.columns && row.values.length !== value.columns.length - 1) {
        report(`Row "${row.label}" needs ${value.columns.length - 1} values, one for each column after the first.`);
      }
      if (value.chart && row.values.some((v) => Number.isNaN(Number.parseFloat(v)))) {
        report(`Row "${row.label}" has a value that is not a number, so it cannot be charted.`);
      }
    }
  });

const papers = defineCollection({
  loader: glob({ pattern: '*/index.md', base: 'src/content/papers' }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string(),
        headline: z.string(),
        shortName: z.string(),
        oneLine: z.string(),
        thread: z.string(),
        status: z.enum(statuses),
        venue: z.string(),
        venueShort: z.string(),
        year: z.number().int(),
        order: z.number(),
        draft: z.boolean().default(false),
        // A built-in drawing, or a picture file next to the text.
        figure: z.union([z.enum(['list', 'bars', 'chunks', 'checks', 'circle']), image()]).optional(),
        authors: z.array(z.string()).min(1),
        links: z.array(z.strictObject({ label: z.string(), url: z.url() })),
        citation: z.string(),
        inOneMinute: z.strictObject({ problem: z.string(), whatWeDid: z.string(), whatWeFound: z.string() }),
        whyItMatters: z.string(),
        howItWorks: z.array(z.strictObject({ title: z.string(), text: z.string() })).min(1),
        tryIt: demo.optional(),
        example: z.strictObject({ quote: z.string(), note: z.string() }).optional(),
        results,
        limits: z.array(z.string()),
        myPart: z.string().default(''),
      })
      .superRefine((paper, context) => {
        if (paper.tryIt?.kind === 'versions' && (paper.results.columns?.length !== 4 || !paper.results.rows)) {
          context.addIssue({
            code: 'custom',
            path: ['tryIt'],
            message: 'The "versions" demo needs a results table with three value columns: diagram only, both, description only.',
          });
        }
        if (paper.tryIt?.kind === 'compare-bars') {
          const { bars, choices } = paper.tryIt;
          if (choices.some((choice) => choice.values.length !== bars.length)) {
            context.addIssue({ code: 'custom', path: ['tryIt'], message: 'Each choice needs one value for each bar.' });
          }
        }
      }),
});

export const collections = { site, threads, papers, experience, education, awards, about, skills, builds };
