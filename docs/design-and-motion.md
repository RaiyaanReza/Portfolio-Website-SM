# Design and motion

The [Figma file](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq) is the source of truth for how pages look.

## Screens

Dark screens are linked here. Each has a light copy in the file.

| Page | Desktop (1440) | Phone (390) |
|---|---|---|
| Home | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=3-2) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=14-360) |
| Research | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=16-239) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=16-597) |
| Experience | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=17-548) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=17-768) |
| About | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=17-965) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=17-1201) |
| TRACE-BN | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=19-786) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=19-1073) |
| Retrieval study | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=19-1325) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=19-1618) |
| Beyond Chunking | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-1070) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-1392) |
| KrishokTech | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-1684) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-1939) |
| ChitraMiti | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-2152) | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=20-2465) |
| Mobile menu | | [open](https://www.figma.com/design/vXavaMY97RIf5IdWqNYBcq?node-id=23-1575) |

Tablet width has no design. It is adapted during the build and checked at 768 and 1024 px.

## Colours

| Name | Dark | Light | Used for |
|---|---|---|---|
| bg | #150B26 | #F7F5FC | Page background |
| card | #2A1548 | #FFFFFF | Cards |
| text | #F4F0FF | #1D1433 | Main text |
| text-secondary | #BDB3D6 | #5A5272 | Supporting text |
| violet | #B8A0FF | #5B2FBF | Anything you can click |
| rose | #FF9CC2 | #A8245E | Small models |
| teal | #5FD9C6 | #0B6E66 | Grounded retrieval |
| amber | #FFB86B | #9A4A0A | Visual reasoning |
| on-violet | #150B26 | #FFFFFF | Text on violet |
| line | white 14% | #1D1433 12% | Borders |
| bar-muted | #766A99 | #8F87A6 | Baseline bars in charts |

Glow, dot-grid and portrait colours are in the Figma variables. In Figma the two colour modes are called Night (dark) and Paper (light).

## Type

| Style | Font | Desktop size / line | Phone |
|---|---|---|---|
| Hero | Preahvihear | 76 / 94 | 44 / 56 |
| Page title | Preahvihear | 56 / 68 | 34 / 44 |
| Section title | Preahvihear | 40 / 52 | 28 / 38 |
| Card title, display | Preahvihear | 26 / 36 | |
| Big number | Preahvihear | 36 / 44 | |
| Name | Plus Jakarta Sans SemiBold | 22 / 30 | |
| Card title, text | Plus Jakarta Sans SemiBold | 19 / 28 | |
| Large body | Plus Jakarta Sans | 19 / 31 | |
| Body | Plus Jakarta Sans | 17 / 28 | |
| Small body | Plus Jakarta Sans | 15 / 24 | |
| Button and navbar | Plus Jakarta Sans SemiBold / Medium | 15 / 20 | |
| Venue and dates | IBM Plex Mono | 13 / 20 | |

## Components in Figma

Brand mark, button, topic chip, status pill, navbar, theme switch, footer, paper card, research map, five figures and five demos.

Each paper card shows a small figure of the paper's idea. A new paper can bring its own, or gets a default one in its thread colour.

## Motion rules

- Movement explains something or answers a touch. Nothing moves just to move.
- Animate position, size by transform, and opacity where possible, so it stays smooth on phones.
- Three speeds: 150 ms (press, hover), 300 ms (menus, switches), 600 ms (page and theme changes).
- Three curves, shared by everything: ease out, ease in and out, and one soft spring.
- The background loop lasts 8 seconds and pauses when it is off screen.
- If the visitor asks their device for less motion, the background stays still and pages change without movement.

## Motion catalogue

| Effect | Where | How | Without support |
|---|---|---|---|
| The headline streams in word by word behind a cursor, then the loop draws itself around "Bengali" | Home banner | CSS only | Shown complete |
| Three arches in the thread colours drift slowly behind her photo | Home banner | CSS only | Still arches |
| Living background: drifting glows, a spotlight on the dot grid that follows the pointer, a research network with light pulses, light along three threads | All pages, strongest on Home | CSS and SVG; the pointer sets two CSS values | Still background |
| A paper's title travels from its card into the page heading | Home and Research to a paper | Cross-document view transition | Normal page load |
| The new theme spreads in a circle from the sun and moon button | Navbar | View transition | Instant switch |
| Picking a thread draws its line and dims the others | Research map | SVG and CSS | Plain highlight |
| Cards glide to their new places | Research filters | View transition | Instant |
| Extra sections fold away and your reading place is kept | "1 min / Full story" | CSS grid transition | Instant |
| Progress bar, and the current section marked in "On this page" | Paper pages | Scroll-driven animation and a small script | Static list |
| Bars grow from zero once, when the results come into view | Paper pages | A small script and CSS | Full bars |
| Five demos that answer each tap | Paper pages | Web components and CSS | First state shown as text |
| Menu slides in and links follow one by one | Phone | `dialog` and `@starting-style` | Plain open |
| Button confirms "Copied" | Citation and email | Clipboard | Text can be selected |
| Buttons press down, link underlines draw, a card's thread line lights on hover | Everywhere | CSS | Not needed |

## What we will not do

- Fade and slide every block in as you scroll
- Take over scrolling
- Cursor trails, loading screens or sound
- Particles or effects with no meaning

These are the usual signs of a site made from a template.

## Quality targets

- Lighthouse 95 or more on a phone for performance, accessibility, best practices and search.
- Every control works from a keyboard, with a visible focus ring.
- Text is readable with JavaScript off.
- Nothing jumps while the page loads.

## Ideas for later

A shader background, or a small animated drawing for each paper. Either can be added to one component without changing the rest.
