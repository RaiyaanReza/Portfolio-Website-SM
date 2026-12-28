# Implementation plan

Updated 28 December 2026. Phases 1 and 2 are built. Everything in this plan is free.

## Goal

A portfolio that a PhD reviewer or a hiring manager understands in a few minutes, with Sanjana's five papers at the centre, and that she or Raiyan can update in a few minutes.

## Success means

- A new paper takes one new folder with one file. It then shows on Home, Research, the research map, the filters and its own page.
- Changing a paper's status takes a few lines in that file.
- A wrong status or a missing field stops the build, and the live site stays as it was.
- All nine pages match the Figma design in dark and light at 390 and 1440 px, and hold up at every width from 360 px.
- Pages score 95 or more in Lighthouse on a phone (a target, measured before launch).
- Text can be read with JavaScript off, and all controls work from a keyboard.

## What gets built

| Page | Address |
|---|---|
| Home | `/` |
| Research | `/research/` |
| Five paper pages | `/research/<paper>/` |
| Experience | `/experience/` |
| About and contact | `/about/` |

Ready but hidden until used: Writing (blog) and extra pages.

## How it fits together

```
Content and data files   (what you edit)
        |
Rules check              (a wrong value stops here)
        |
Astro builds pages       (plain HTML, CSS, a little JavaScript)
        |
GitHub Pages publishes   (only if the build passed)
```

## Phases

Each phase ends with screenshots for you to review. Work happens on a branch and reaches `main` only after your OK.

| Phase | What is built | Done when |
|---|---|---|
| 1. Frame | Astro project, colours, fonts, navbar, mobile menu, theme switch, footer, living background | It matches Figma in both themes |
| 2. Research | Content files and their rules, the words from [page copy](page-copy.md), Research page, five paper pages | A misspelled status stops the build, and the six pages match the design |
| 3. Other pages | Home, Experience, About | All nine pages are in place |
| 4. Motion and demos | Everything in the [motion catalogue](design-and-motion.md#motion-catalogue), including the five demos | Each effect works, also with reduced motion |
| 5. Finish | Writing and extra pages, sitemap, link previews, not-found page, the publish step, the checks in [publishing](publishing.md) | It is ready to copy to Sanjana's account |

## How each phase is checked

- Type and content check, then a full build.
- Screenshots at 390, 768 and 1440 px, dark and light, compared with Figma where a design exists.
- A keyboard pass and a reduced-motion pass.
- Every internal link opens.

## Still to come

Some text and pictures are not ready yet. None of it blocks the build, and an empty section stays hidden on the live site.

## Risks

| Risk | What we do |
|---|---|
| No tablet design | Adapt at 768 and 1024 px and show it to you |
| Page-to-page transitions are new in browsers | Older browsers load the next page normally |
| Astro releases major versions often | Versions are pinned and upgraded only on purpose |
| Design changes during the build | Colours and type are shared settings, so many changes are one line |

## Decisions

- Astro in place of the Next.js suggested at first, and plain CSS in place of Tailwind.
- GitHub Pages from Sanjana's account. Nothing paid.
