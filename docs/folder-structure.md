# Folder structure

Code goes into these folders phase by phase. A folder with nothing in it yet holds an empty `.gitkeep` file.

```
.
├── docs/                 Plans and guides
│   └── templates/        Starting points for a new paper, post or page
├── public/               Served exactly as they are
│   └── files/            CV and other downloads
└── src/
    ├── assets/           Pictures used across pages (portrait, award photos)
    ├── content/          Anything with its own page
    │   ├── papers/       One folder per paper: its text and pictures
    │   ├── writing/      One folder per blog post
    │   └── pages/        One folder per extra page
    ├── data/             Short facts (profile, links, threads, experience, awards) and their helpers
    ├── components/
    │   ├── layout/       Navbar, mobile menu, footer, "On this page" rail
    │   ├── home/         The sections of the Home page
    │   ├── ui/           Buttons, chips, status pills
    │   ├── research/     Paper cards, research map, filters
    │   ├── paper/        The sections of a paper page
    │   ├── demos/        The "Try it" pieces
    │   └── effects/      Background, theme switch, scroll effects
    ├── layouts/          Page frames: base, paper, post, simple page
    ├── pages/            The web addresses
    ├── scripts/          Small shared TypeScript
    └── styles/           Colours, type and motion settings
```

## Web addresses

| Address | File that makes it |
|---|---|
| `/` | `src/pages/index.astro` |
| `/research/` | `src/pages/research/index.astro` |
| `/research/trace-bn/` and other papers | `src/pages/research/[paper].astro` |
| `/experience/` | `src/pages/experience.astro` |
| `/about/` | `src/pages/about.astro` |
| `/writing/` and each post | `src/pages/writing/` |
| Any extra page, such as `/talks/` | `src/pages/[page].astro` |
| Not found | `src/pages/404.astro` |

The five paper folders are `trace-bn`, `retrieval-study`, `beyond-chunking`, `krishoktech` and `chitramiti`.

## Project files

| File | Job |
|---|---|
| `package.json`, lock file, `.nvmrc` | Tools and their pinned versions |
| `astro.config.mjs`, `tsconfig.json` | Project settings |
| `src/content.config.ts` | The rules every content file must follow |
| `.github/workflows/publish.yml` | Publishes the site from Sanjana's repository (added in phase 5) |

## Naming

- Content folders and files: lowercase with hyphens, short and readable.
- A content folder's name becomes its web address.
- Component files: `PaperCard.astro`, `ResearchMap.astro`.
- Only the README and settings files sit at the top level.
