# Multi-Facility Project Tracker project page: design rounds

The record of each design round for the Multi-Facility Project Tracker
project page (`/projects/multifacilityprojecttracker`), newest first.

The mockups themselves stay on the maintainer's machine, outside git, in the
reports folder under `portfolio/design-options/project-tracker-page/`, one
file per round. They are deleted once the chosen design is built; this record
stays.

## 2026-12-10: Three directions

File: `2026-12-10-three-directions.html`

- **Asked for:** the picture-first treatment the agentic, vision and client
  manager pages have, for the platform built for six hospitals, with little
  written about it beyond the live page.
- **Facts gathered first:** ASP.NET Core 3.1 throughout (the live page's
  stack said 5.0; corrected), built by him alone alongside running the
  projects, in daily use for one to two years. The rest comes from the live
  page, the resume's line on it, and his two maps in `public/images/`
  (procurement as a swimlane; the approval process's events, each sending an
  email and writing a history line, with a Windows service timer for overdue
  tasks).
- **Came back:** three structures using the same words, each built around one
  object you'd recognize in a second:
  - The Map: his purchase process redrawn as a swimlane across the page, the
    normal path solid, the send-backs red and dashed; a list on phones.
  - The Request: an example change request beside the title (reviewers, due
    date, history), then the steps every request runs through and what
    happens when one is updated, canceled, rejected or overdue.
  - Before & After: the weekly meeting's 60 minutes against 25–30, then four
    scattered places (paper, email, spreadsheets, SharePoint) becoming one
    system.
- **Recommended:** The Map, because it proves the page's first claim (he
  mapped the work before building) in a picture a board or a hiring manager
  reads at a glance. The case against it: it shows only purchases and nothing
  of the software; The Request shows the software better, and its "every
  request runs the same way" strip could sit under The Map.
- **Chosen:** The Map, on its own (not with The Request's strip). Built
  2026-12-10 as `ProjectMapStory.vue` (drawn for a project whose content has
  a `mapStory`) and `SwimlaneDiagram.vue`, which works the drawing out from
  the content: one band per person, the steps left to right, the normal path
  solid accent, each send-back a dashed red line (a new `--color-back`
  token), and one aside for returns. It draws from 1024px up; below that the
  same steps are a list, each with who handles it and where it goes back.
  Step names were shortened to fit their boxes ("Quotes right?", "Delivery
  right?"). His two original maps open full size from thumbnails. The live
  page's written sections (overview, architecture, approach, outcome,
  artifacts) are gone; their facts are in the new page. Not chosen: The
  Request, Before & After. Approved 2026-12-10; the mockup was deleted then.
- **Fixed 2026-12-11:** the arrows had no room. The gap between columns was
  narrower than an arrowhead, so each arrow landed on the corner of its line
  and the steps read as boxes pushed together. Now each step leaves from its
  bottom, drops into the next band and runs across into the next step. A
  send-back to the band above enters at the step's right, and the columns are
  wider. The drawing now shows from 1280px up, where its smallest words stay
  readable; below that it's the list.
