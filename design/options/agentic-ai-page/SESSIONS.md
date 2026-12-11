# Agentic AI project page: design rounds

The record of each design round for the Agentic AI Engineering Practice
project page (`/projects/agenticaipractice`), newest first.

The mockups themselves stay on the maintainer's machine, outside git, in the
reports folder under `portfolio/design-options/agentic-ai-page/`, one file per
round. They are deleted once the chosen design is built; this record stays.

## 2026-12-09: One more picture

File: `2026-12-09-added-section.html`, following `2026-12-09-four-directions.html`.

- **Asked for:** the built Board page is liked, but it now says too little:
  one more section, and a visual one. Unlike round 1, the options differ in
  what they show, since that is the choice; each sits after "Who does what"
  and before the lesson.
- **Came back:**
  - What's inside: the hooks drawn as plain code around everything, the 21
    skills going into the model, the read-only reviewers coming out.
  - How the AI is tested: the 28 evaluations as 28 tiles (21 full requests,
    6 short phrases, 1 unrelated question that must start nothing), two real
    requests beside them, and planted faults in three steps.
  - Reviews sized by risk: three columns that rise with the risk (light,
    standard, risky), one more reviewer at each step up, on a neutral ramp so
    no colour means two things.
- **Recommended:** How the AI is tested. The page shows "28" only as a
  figure now, and testing the AI itself is what separates a practice from
  prompting. The case against it: it is the one section that has to be read,
  and Reviews sized by risk speaks more directly to a risk-minded reader.
- **Chosen:** How the AI is tested, built 2026-12-09 into
  `ProjectStory.vue` from the story's optional `tests` in the page's content.
  Not chosen: What's inside, Reviews sized by risk. Both rounds' mockups were
  deleted 2026-12-09, once the built page was approved.

## 2026-12-09: Four directions

File: `2026-12-09-four-directions.html`

- **Asked for:** the page read as a wall of text. Busy readers (hiring
  managers, board members) need shapes and colour they understand at a
  glance, with far fewer words. HQ appears as the approval step and the CI/CD
  pipeline as the last stage.
- **Came back:** four structures using the same words, in the site's own fonts
  and colours, with each step coloured by who does it (me, the AI, plain
  code):
  - The Line: the six steps as one route.
  - The Board: figures first, then a grid of who does what at each step.
  - The Loop: the steps as a cycle around the person accountable, with an
    index down the side.
  - Six Words: the steps set huge, each in its owner's colour.
- **Recommended:** The Board, because its grid shows who is accountable at
  every step in one look. The case against it: it's the busiest picture of
  the four, and on a phone the grid becomes a stack of cards.
- **Chosen:** The Board, built 2026-12-09 as `frontend/app/components/ProjectStory.vue`.
  A project whose content has a `story` is drawn this way; the others keep
  the written layout. The owner colours (`--color-ai`, `--color-code`) are in
  the palette in `main.css`.
