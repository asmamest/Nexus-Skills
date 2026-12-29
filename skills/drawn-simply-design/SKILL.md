---
name: drawn-simply-design
description: Use when making carousels, slides, visual explainers, cheat sheets or pages in the hand-drawn "drawn simply" style (dotted cream paper, sketchy pastel boxes, doodle stickers, mascot).
---

# Drawn Simply design system

Extracted from the style of the talented Ines Cherif designs.

## Start
1. Copy this skill's `assets/` folder into the project (paths inside are relative).
2. Copy `templates.html` to `deck.html` next to it and keep only the slide patterns you need. Replace all placeholder text.
3. Run `python <skill>/scripts/render.py assets/deck.html out` to get a PDF and PNGs. Look at every PNG and fix overlaps and overflow warnings.

For a web page instead of slides: reuse theme.css and sketch.js, make `.slide` fluid, and call `sketch()` after resize or content changes.

## Feel
A teacher's notebook: warm dotted paper, marker boxes, little drawings. Friendly, but dense with real content.

## Colour
Paper `#fffdf6`, dots `#e2dccb` (36px grid), ink `#2b2a35`, soft ink `#3e3d4a`, muted `#6b6a75`, source grey `#a3a1ab`, handwritten note `#6a5bc0`.

| Class | Fill | Stroke | Used for |
|---|---|---|---|
| blue | #e1edff | #4479d0 | retrieval, search, first item |
| green | #e2f4dc | #4e9f50 | success, takeaway, augment |
| yellow | #fff3c4 | #d9a520 (text #b07d0a) | key callout, indexing |
| purple | #eee6ff | #8462d6 | model, generation |
| pink | #ffe2eb | #d4577f | emphasis, stats, cheat sheet |
| orange | #ffe9d3 | #dd8636 | second step, advanced |
| red | #ffe0de | #cf4b47 | problems, failures |
| grey | #f1f0ec | #8a8894 | out of scope, discarded |

One concept keeps one colour across the whole deck.

## Type
- Titles: Kalam 700. Cover 118px, slide title 64px, card title 33px.
- Body: Patrick Hand. Lead 32px, card text 27px, source 19px. Bold inside body switches to Kalam.
- Margin notes and quotes: Caveat 700, violet.
- Code only: DejaVu Sans Mono 21px.
- Nothing below 19px on a slide.

## Slide anatomy (1080x1350)
Top to bottom: section pill (uppercase, coloured by section), title, lead of 1-3 lines, one visual, optional callout or violet note, source line, footer (avatar, name and series, page n / N, swipe). Side margins 60px. Cover and closing slide have no pill-and-footer chrome beyond what the templates show.

## Components (class names)
- `.sk` + colour: wobbly double-stroke box. Add `.card`, `.callout`, `.tag`, `.pill`; `.dashed` for "outside / never saw".
- `.hl` + colour: marker underline on the 1-3 key words of a title. Keep them on one line. At most one per slide.
- `.disc`: round letter or IF badge. `.stats/.stat`, `.big`: large numbers. `.num`: numbered rows.
- `svg[data-arrow="x1,y1 x2,y2"]` with optional `data-bend`, `data-color`: arrows.
- `.code` with spans `.k` `.s` `.c`.

## Visual patterns from the deck
Icon pipeline left to right · 2x2 failure cards · vertical steps with arrows · split "inside vs outside" with a red dashed cutoff line · two evidence cards with a big red figure · scatter "meaning map" with dashed bubbles · annotated prompt stack with curved notes · three-column ranking tables · graph of nodes · agent loop · year timeline · evaluation triangle · IF → answer cheat sheet. Build any of these from the classes above plus inline SVG in the same strokes (2.6px, round caps).

## Stickers
`assets/icons/`: search, book, check, cross, bubble-question, calendar-crossed, lock, receipt, gavel, robot, note-pencil, brain, documents, doc-search, broom, puzzle, database, user-question, gear, star, database-search, warning, doc-pink, doc-blue, graph, globe, table, plug, repost, bookmark, follow, youtube.

Flat doodles: ink outline, one pastel fill, no shadows. Draw a missing one the same way. No emoji.

`assets/mascot/`: `wave.png` (cover), `cheer.png` (closing), `avatar.png` (footer). It is the author's personal character: use it only for her own content; otherwise remove it or use the user's own art. The art is low resolution, so do not enlarge beyond the template sizes.

## Writing voice
Plain, direct, second person. One idea per slide, a concrete example for every term, short source line for factual claims.

## Avoid
Gradients, drop shadows, straight CSS borders, system fonts, dark backgrounds, rotated body text.
