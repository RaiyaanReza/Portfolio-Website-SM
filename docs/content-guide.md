# How to update content

This is how updating will work once the site is built. Every change is a file saved to GitHub. The host then rebuilds the site on its own.

The field names below are the proposed shape. They are fixed in phase 3 of the [plan](implementation-plan.md), and this guide is updated to match.

## Where each thing lives

| What | Where |
|---|---|
| A paper | `src/content/papers/<name>/index.md` |
| A blog post | `src/content/writing/<name>/index.md` |
| An extra page | `src/content/pages/<name>/index.md` |
| Name, status line, headline, email, links, tab title | `src/data/site.yaml` |
| Research threads and their methods | `src/data/threads.yaml` |
| "What I build" | `src/data/builds.yaml` |
| Experience, education, awards | `src/data/experience.yaml`, `education.yaml`, `awards.yaml` |
| About text and skills | `src/data/about.yaml`, `skills.yaml` |
| CV | `public/files/cv.pdf` |

## Add a paper

1. Copy [the paper template](templates/paper.md) to `src/content/papers/<short-name>/index.md`.
2. Fill in the fields. Delete any section you do not have yet; it is then not shown.
3. Keep `draft: true` until it is ready, then set it to `false`.
4. Save to GitHub.

The picture on the card is optional. Put a drawing next to the text and name it in `figure`. Without one, the card gets a simple picture in its thread colour.

The paper appears by itself on the Research page, under its thread on Home and the research map, in the filters and in the "Next" links.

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

## "Try it" demos

A paper can reuse one of five demo types with its own words and numbers. Add a `tryIt` block and name the type.

| Type | Used by | What the visitor does |
|---|---|---|
| `parts` | TRACE-BN | Opens one answer part by part |
| `compare-bars` | Retrieval study | Switches the question language and the bars move |
| `record-views` | Beyond Chunking | Sees one record stored three ways |
| `walkthrough` | KrishokTech | Steps through a preset chat |
| `versions` | ChitraMiti | Changes what the model sees and the scores change |

A new kind of demo is a new component in `src/components/demos/`.

## Add a blog post

Copy [the post template](templates/post.md) to `src/content/writing/<short-name>/index.md`. "Writing" appears in the navbar when the first post is no longer a draft.

## Add a page

Copy [the page template](templates/page.md) to `src/content/pages/<short-name>/index.md`. The folder name is the address. Set `showInNav: true` to put it in the navbar. The names `research`, `experience`, `about` and `writing` are taken.

## Add a research thread

Add an entry to `src/data/threads.yaml` with a name, question, methods and colour. Add the colour for both themes in `src/styles/`.

## Hide something without deleting it

Set `draft: true` in that file.

## Edit from the browser (optional)

[Pages CMS](https://pagescms.org) shows forms for these files and saves each change to GitHub. To use it, the repository owner signs in with GitHub and gives it access to this repository. The files stay ordinary text, so you can stop using it at any time. It is set up and tested in phase 7.

## If the build fails

The live site stays as it was. The host shows a message naming the file and the field, for example:

```
papers → sample data does not match collection schema.
  status: Invalid option: expected one of "published"|"accepted"|"under-review"|"preprint"
```

Fix that line and save again.

## Never save these to the repository

Passwords, keys, or documents with private details. Git keeps old versions even after a file is deleted.
