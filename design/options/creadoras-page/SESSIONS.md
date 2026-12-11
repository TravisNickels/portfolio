# Creadoras de Éxito project page: design rounds

The record of each design round for the Creadoras de Éxito project page
(`/projects/creadorasdeexito`), newest first.

The mockups themselves stay on the maintainer's machine, outside git, in the
reports folder under `portfolio/design-options/creadoras-page/`, one file per
round. They are deleted once the chosen design is built; this record stays.

This repo is public, and the portal's own repos are private: this record says
what was decided, never more about how the system works than the page does.

## 2026-12-10: Leading the eye

- **Asked for:** built, The Week read as thin lines, outlined boxes and
  arrows at one weight from top to bottom, with nothing for the eye to land
  on. The agentic page was the model: each section a different form, each
  with one bold shape. The calendar decision comes off the page; the other
  five stay.
- **Came back:** `2026-12-10-eye-path.html`, follows
  `2026-12-10-three-directions.html`. Three whole pages, the same words:
  - **The Band:** a dark band for the title, the week and the figures; the
    post as two windows, one per domain; the decisions as one card of five
    columns; a dark card for what's next, beside the lesson.
  - **The Blocks:** colour in filled blocks, not lines. The figures are tiles,
    the week a row of five tiles with a line back to the start, the post one
    card split by language, the drawing calmed to filled boxes and grey
    lines, and the decisions filled tiles.
  - **The Column:** one centred column, big statements, the post in large
    type, and the decisions numbered in a single column.
- **Recommended:** The Band, for a strong first object and a different form
  in every section. The case against it is that it shares the agentic page's
  opening.
- **Chosen:** a mix, section by section. The Blocks' opening (the title
  beside its figures as tinted tiles), The Column's loop (filled icon discs,
  centred) and its centred headings, The Band's two windows for the post, The
  Blocks' calm drawing, The Column's numbered decisions, and The Band's dark
  card for what's next beside the lesson. Built 2026-12-10 into
  `ProjectWeekStory.vue`, `WeekLoop.vue` and `ArchitectureDiagram.vue`. The
  mix keeps the agentic page's lesson: every section a different form, with
  one bold shape to land on, without copying its dark opening. Not chosen: any
  of the three whole.
- **Approved 2026-12-11;** the mockups of both rounds were deleted then.

## 2026-12-10: Three directions

- **Asked for:** a new, visual page for the project, keeping its
  architecture, since the portal had changed a lot since the page went up in
  July. It tells the live portal as it is now, closes with a short line on
  what came next, and gives no user numbers.
- **Came back:** `2026-12-10-three-directions.html`, the same words,
  figures and architecture drawing in three layouts:
  - **The Week:** leads with the director's week as a loop, then one post
    going from Spanish to English, then the architecture and the decisions.
  - **The Blueprint:** leads with the architecture, with numbered pins
    matched to the decisions.
  - **The Year:** leads with commits month by month, with what landed when,
    then the architecture with what's new since July marked.
- **Recommended:** The Week, matching the last two picks (the person first,
  then how it works); the case against it was that this is the site's
  strongest engineering story, which The Blueprint shows first.
- **Chosen:** The Week. Built 2026-12-10 as `ProjectWeekStory.vue` (drawn for
  a project whose content has a `weekStory`), `WeekLoop.vue` (the loop, a
  list below 640px) and `ArchitectureDiagram.vue` (boxes and lines placed by
  the content, a list by group below 1024px). The Mermaid diagram and the
  written sections are gone; the four decisions from July stay.
- **Trimmed before building, at his ask,** so the page says what the portal
  does without how it does it: each stop of the loop is in general words,
  the scheduled jobs and the stored data aren't detailed, an incident is
  described by the check it led to, and what came next isn't named. The
  tagline and description say "team platform".
- **Not chosen:** The Blueprint, The Year.
