# Implementation plan

Written 28 December 2026. No site code exists yet.

## Goal

A portfolio that a PhD reviewer or a hiring manager understands in a few minutes, with Sanjana's five papers at the centre, and that she or Raiyan can update in a few minutes.

## Success means

- A new paper takes one new folder with one file. It then shows on Home, Research, the research map, the filters and its own page.
- Changing a paper's status takes a few lines in that file.
- A wrong status or a missing field stops the build, and the live site stays as it was.
- All nine pages match the approved design in dark and light at 390 and 1440 px, and hold up at every width from 360 px.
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
Host publishes them      (only if the build passed)
```

## Phases

Each phase ends with something you can open and review. Work happens on a branch and reaches `main` only after your OK.

| Phase | What is built | Done when |
|---|---|---|
| 1. Setup | Astro project, Node version, TypeScript, Prettier, colour and type settings, fonts, base page. The theme is picked before the page is drawn, so it never flashes. | A styled empty page builds, with a preview link if hosting is connected |
| 2. Frame | Navbar, mobile menu, theme switch, footer, living background | Matches Figma in both themes at 390 and 1440 px, and holds up at 768 px |
| 3. Content | Rules for every content type, data files, all current content from [page copy](page-copy.md) | A misspelled status or a missing field stops the build with a clear message |
| 4. Research | Research page with map and filters, paper page layout, five paper pages | The six pages match the design and their links work |
| 5. Other pages | Home, Experience, About | All nine pages are in place and every internal link works |
| 6. Motion and demos | Page-to-page title movement, theme circle, map and filter movement, reading switch, five demos, scroll effects | Every row of the [motion catalogue](design-and-motion.md#motion-catalogue) works, also with reduced motion |
| 7. Room to grow | Writing, extra pages, sitemap, RSS, link preview pictures, not-found page, optional web editor | A test post and a test page publish from one file each, then are removed |
| 8. Launch | Checks in [publishing](publishing.md), cleaned CV, domain | The launch checklist passes |

Basic hover, press and menu movement is built with each part. Phase 6 adds the signature effects.

## How each phase is checked

- Type and content check, then a full build.
- Screenshots at 390, 768 and 1440 px, dark and light, compared with Figma where a design exists.
- A keyboard pass and a reduced-motion pass.
- An internal link check.

## Needed from Sanjana and Raiyan

None of these blocks the start. An empty section stays hidden on the live site.

- Her part in each paper, two or three lines each
- A line on each teaching role and on the AI Dojo
- A portrait, and photos or certificates for the awards
- A CV file without phone number, gender, nationality or referees' details
- The right LinkedIn address and a personal email
- The other four parts of the tutoring example
- PhD area, intake and the job titles she wants
- Confirmation of the headline
- A check of the five citation lines against the official records

## Risks

| Risk | What we do |
|---|---|
| No tablet design | Adapt at 768 and 1024 px and show it to you |
| Page-to-page transitions are new in browsers | Older browsers load the next page normally |
| Astro releases major versions often | Versions are pinned and upgraded only on purpose |
| Design changes during the build | Colours and type are shared settings, so many changes are one line |
| The web editor may not suit the paper files | Tested in phase 7; editing files on GitHub always works |

## To confirm before phase 1

1. Astro in place of Next.js.
2. Plain CSS in place of Tailwind.
3. Whether this is paid work. It decides the host terms ([publishing](publishing.md)).
