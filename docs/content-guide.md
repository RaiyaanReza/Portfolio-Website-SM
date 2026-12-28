# How to update content

Every change is a file saved to GitHub, and GitHub then rebuilds and publishes the site. The publish step arrives in phase 5 of the [plan](implementation-plan.md). Until then, `npm run build` runs the same check on your computer.

Everything in the table below works today except blog posts and extra pages, which arrive in phase 5.

## Where each thing lives

| What | Where |
|---|---|
| A paper | `src/content/papers/<name>/index.md` |
| A blog post | `src/content/writing/<name>/index.md` |
| An extra page | `src/content/pages/<name>/index.md` |
| Name, status line, headline, banner buttons, email, links, tab title | `src/data/site.yaml` |
| Portrait photo on Home and About | `src/assets/portrait.jpg` (or `.png`, `.webp`, `.avif`) |
| Research threads and their methods | `src/data/threads.yaml` |
| "What I build" | `src/data/builds.yaml` |
| Experience, education, awards | `src/data/experience.yaml`, `education.yaml`, `awards.yaml` |
| About text and skills | `src/data/about.yaml`, `skills.yaml` |
| CV | `public/files/cv.pdf` |

## Add a paper

1. Copy [the paper template](templates/paper.md) to `src/content/papers/<short-name>/index.md`.
2. Fill in the fields. You may leave out `figure`, `tryIt`, `example`, `myPart` and the text at the bottom; what is left out is not shown. The build stops if a field it needs is missing.
3. Keep `draft: true` until it is ready, then set it to `false`. Drafts show with `npm run dev` and never on the built site.
4. Save to GitHub.

`thread` is the key of a thread in `src/data/threads.yaml`. `order` sets the place on the Research page.

The picture on the card is `list`, `bars`, `chunks`, `checks` or `circle`. To use your own, put it next to the text and write `figure: ./picture.svg`. With no `figure`, the card draws `list`.

The paper appears by itself on the Research page, in the filters and in the "Next" links, and under its thread on Home and in the research map.

### Quotes

Put quotes around text that has a colon followed by a space, such as a paper title. In the one-line forms `[a, b]` and `{ label: Paper, url: ... }` a comma starts the next item, so quote any text there that has a comma.

## Change a paper's status

Open the paper's `index.md` and edit these lines:

```yaml
status: published          # published, accepted, under-review or preprint
venue: Full name of the venue
venueShort: Short name
citation: >-
  The new citation line.
```

Pills, tags, filters and lists all follow. If there is a new official link, add it under `links`.

## Add or change a picture

1. Put the file next to the text it belongs to. Portraits and award photos go in `src/assets/`.
   The portrait sits in an arch 7 wide by 10 tall, so crop it that way first, with the face in the upper third.
2. In text, write `![What the picture shows](./diagram.png)`.
3. Always describe the picture. Screen readers read that description.

Large pictures are fine. The build makes smaller copies.

## Links and buttons

Each paper lists its own buttons, so a slide deck, poster or video needs no code:

```yaml
links:
  - label: Paper
    url: https://...
  - label: Slides
    url: https://...
```

The first link is the filled button.

## Results

Use big numbers, a table, or both.

- Big numbers: `tiles`, a list of `number` and `text`.
- A table: `columns` (the first names the rows) and `rows`, each with a `label` and one value for every column after the first. `caption` goes above it.
- The same numbers as bars: add `chart` with `max` and `colours`, one colour for each value column (`muted`, `thread`, `violet`, `rose`, `teal` or `amber`). A row may set `chartLabel`, a shorter name, and `chartMax`, its own scale.
- `notes`: short points under the results.

## "Try it" demos

A paper can reuse one of five demo types with its own words and numbers. Copy the `tryIt` block from the paper that uses the type, then change it. The build names any field that is missing or wrong.

| `kind` | Copy it from `src/content/papers/` | What the visitor does |
|---|---|---|
| `parts` | `trace-bn` | Opens one answer part by part |
| `compare-bars` | `retrieval-study` | Switches the question language and the bars change |
| `record-views` | `beyond-chunking` | Sees one record stored three ways |
| `walkthrough` | `krishoktech` | Steps through a preset chat |
| `versions` | `chitramiti` | Changes what the model sees and the scores change |

`versions` also needs a results table with three value columns: diagram only, both, description only. Its drawing is the circle problem, so a different drawing needs new code.

A new kind of demo is a new component in `src/components/demos/` and its rules in `src/content.config.ts`.

## Add a blog post

Copy [the post template](templates/post.md) to `src/content/writing/<short-name>/index.md`. "Writing" appears in the navbar when the first post is no longer a draft.

## Add a page

Copy [the page template](templates/page.md) to `src/content/pages/<short-name>/index.md`. The folder name is the address. Set `showInNav: true` to put it in the navbar. The names `research`, `experience`, `about` and `writing` are taken.

## Add a research thread

Add an entry to `src/data/threads.yaml` with `order`, `name`, `question`, `methods` and `colour`. The colours ready to use are `rose`, `teal`, `amber` and `violet`. A new colour needs a line in `src/styles/tokens.css` and in the list in `src/content.config.ts`.

## Experience, education and awards

- `experience.yaml`: one entry for each role, with `title`, `where`, `from` and `to`. Write months as `'2026-09'`, in quotes; `to` can be `now`. `detail` adds a sentence under the role. A `home` line with `title` and `where` also puts the role on the Home timeline. The newest role goes first by itself.
- `education.yaml`: `title`, `where` and `when`, shown in the order written.
- `awards.yaml`: `title`, `short` (the Home page), `text` (the Experience page) and `colour`. For a certificate or photo, save it in `src/assets/awards/` and add `photo: ../assets/awards/<file>.jpg`.

## About page, skills and "What I build"

- `about.yaml`: the paragraphs, what she wants to study next, what she is looking for, and languages.
- `skills.yaml`: groups, each with `name`, `colour` and `items`.
- `builds.yaml`: each card has `eyebrow`, `title`, `line` and `buttons`. A button has `text` and either `link` (the name of a link in the paper's file) or `url`. `paper` names a paper folder and adds "Read the story". `flow` draws four circles: start, check, yes, no.

## Add the CV

Save it as `public/files/cv.pdf`. The "Download CV" buttons (navbar, phone menu, Home and About) then appear by themselves. Until then they stay hidden. Use a copy without your phone number or referees, because the site and its repository are public.

## Hide something without deleting it

Set `draft: true` in that file.

## Edit from the browser

Open the file on GitHub, press the pencil button, change it and commit to `main`. Nothing needs installing.

## If the build fails

The live site stays as it was. The message names the file and the field. On GitHub it is in the Actions tab, for example:

```
papers → sample data does not match collection schema.
  status: Invalid option: expected one of "published"|"accepted"|"under-review"|"preprint"
```

Fix that line and save again.

## Never save these to the repository

Passwords, keys, or documents with private details. Git keeps old versions even after a file is deleted.
