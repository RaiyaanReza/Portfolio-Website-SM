# Tech stack

Versions and browser support checked on 28 December 2026.

## What the stack has to do

- Let one person add or change a paper, a status, a picture, a page or a post in minutes.
- Keep working for years with little upkeep. This is a portfolio, not a product with heavy traffic.
- Allow any kind of animation, now or later.
- Feel carefully made: quick, smooth and usable by everyone.

## The choice

| Part | Choice | Why |
|---|---|---|
| Framework | Astro 7, static output | Made for content sites. Pages are plain HTML, with JavaScript only where a component needs it. |
| Content | Markdown and YAML files in this repository, checked by rules | No database to look after. A wrong value stops the build, so it never reaches the live site. |
| Rich posts | MDX | Lets a post or page hold a live component when needed. |
| Language | TypeScript 6.0 | Catches mistakes early. Version 7 is out, but Astro's type checker does not support it yet. |
| Styling | Plain CSS with shared design settings, scoped to each component | No styling library to upgrade. The special work here is animation CSS anyway. |
| Motion | The browser's own tools first (below) | Smooth, small, and nothing to go out of date. |
| Interactive parts | Small TypeScript web components | The demos, map, filters and menu do not need a UI framework. |
| Pictures | Astro's image processing | Drop in a normal picture. The build makes the sizes and modern formats. |
| Fonts | Preahvihear, Plus Jakarta Sans, IBM Plex Mono, served by the site | No requests to font services. |
| Node | 26 LTS | Supported until April 2029. Node 22 ends in April 2027. |
| Package manager | npm | Comes with Node. |
| Checks | `astro check`, Prettier, an internal link check, Playwright screenshots | Enough for a site this size. |
| Hosting | Cloudflare (recommended) or Vercel | See [Publishing](publishing.md). |
| Editing without code (optional) | Pages CMS | Web forms that save into this repository. |

## Motion without an animation library

Browsers can now do what used to need a library.

| Need | Browser feature | In all major browsers since |
|---|---|---|
| Title morphing from one page to the next | Cross-document view transitions | December 2026 |
| Smooth changes inside a page (filters, theme) | View transitions | October 2025 |
| Effects tied to scrolling | CSS scroll-driven animations | October 2026 |
| Menus that animate open and closed | `@starting-style` | August 2024 |
| Spring-like movement | `linear()` easing | December 2023 |
| Light travelling along lines | Motion paths and SVG | 2022 |

Older browsers show the same content without the effect.

If an effect needs more (a WebGL background, a Rive or Lottie drawing, 3D, or a React component using Motion or GSAP), Astro can load it for that one component. The rest of the site does not change.

## Why Astro

Next.js was suggested first. After weighing the needs above, Astro fits better.

| Option | Good at | Why not here |
|---|---|---|
| Next.js | Web applications | Ships the React runtime to the browser even for plain text pages, and has more moving parts than a portfolio needs. Content needs extra tooling. |
| SvelteKit | Built-in animation helpers | A second component language to learn, and no built-in content rules. |
| Hugo or Eleventy | Simple, long-lived sites | Custom interactive pieces take more hand work. |
| Plain HTML and CSS | No build step | A new paper means editing several pages by hand. |

React knowledge still applies, because React components work inside Astro.

## Costs of this choice

- Astro releases major versions often (version 6 in March 2026, version 7 in June 2026). Versions are pinned, so nothing changes until someone upgrades on purpose.
- Page-to-page transitions are very new. Older browsers simply load the next page.
- Plain CSS takes a little more care than utility classes.

## Keeping it healthy for years

- A lock file pins every version.
- Upgrade at most once a year, and only if wanted: run `npx @astrojs/upgrade`, then the checks.
- Content is plain text files, so it can move to any other tool.
- The built site is plain files, so it can move to any host.

## Left out on purpose

- A database or a CMS server
- A UI framework or an animation library, until an effect truly needs one
- Tailwind (it can be added later)
- A contact form (the site shows an email address to copy)
- Visitor counting (the host can add a privacy-friendly one later)
- A language switch (the design has no Bangla script)

## Tried before choosing

A throwaway project outside this repository had Astro 7.5.3, MDX 8.2.1, TypeScript 6.0.3 and the three fonts installed. It built on Node 22.24 and Node 26.15, passed the type check, and refused a misspelled paper status with a clear message.

## Versions to start with

| Package | Version |
|---|---|
| astro | 7.5 |
| @astrojs/mdx | 8.2 |
| @astrojs/sitemap | 3.7 |
| typescript | 6.0 |
| @fontsource/preahvihear | 6 |
| @fontsource-variable/plus-jakarta-sans | 6 |
| @fontsource/ibm-plex-mono | 6 |
