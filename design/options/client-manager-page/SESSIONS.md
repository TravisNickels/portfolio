# Client Manager Demo project page: design rounds

The record of each design round for the Client Manager Demo project page
(`/projects/clientmanagerdemo`), newest first.

The mockups themselves stay on the maintainer's machine, outside git, in the
reports folder under `portfolio/design-options/client-manager-page/`, one
file per round. They are deleted once the chosen design is built; this record
stays.

## 2026-12-10: Up close

No mockup file; built straight onto the page, which is its review.

- **Asked for:** more than Two Screens alone. He liked the two windows, but
  the page made the work look simpler than it was; he wanted a few sections
  breaking it down.
- **Offered:** four parts of the demo, each checked against its code, each
  as a section with one small picture. He picked all four.
- **Built:** an "Up close" section under the two screens,
  `FlowCloseUps.vue`, words beside the picture from 1280px up and above it
  below that. The colours keep the two screens' meaning: solid accent is
  what you wait for, dashed accent the background, dashed grey stopped.
  - Nothing gets lost: three frames of the worker stopping, saves waiting in
    the queue, and the worker coming back. Checked: durable queues,
    persistent messages, a message acknowledged only after it's handled, and
    one that fails requeued.
  - Two pipelines I wrote: the API's publish steps (check, give it an ID,
    wrap it with the trace ID, send and wait for RabbitMQ's confirm) beside
    the worker's consume steps (open the envelope, look up its type, read
    it, pick up the trace ID, save), each as a line of steps.
  - Starting in order: Docker's four steps as a staircase, each service
    waiting for the ones it needs to report healthy.
  - Tested at each edge: the tests by part (screen 19, API 13, pipelines 7,
    worker 3), with what each part's tests prove.
- **Corrected:** the page said 43 tests; it's 42. The 43rd was the untouched
  Playwright test Vue's starter adds, which still looks for "You did it!".

## 2026-12-09: Real sites to react to

File: `2026-12-09-references.html` (follows `2026-12-09-three-directions.html`
and the flowchart build recorded under it)

- **Asked for:** something different. The built flowchart page looked
  better but was still "a lot of things to look at", and not clear at a
  glance what you're looking at. The other two pages each work through one
  thing that stands out: the agentic page's grid of checks, the vision
  page's phone.
- **Came back:** seven real sites, each explaining a message or live-update
  flow with one picture, with what each would mean for this page and what
  it would give up: Two Screens (Liveblocks' live cursors), Envelopes
  (CloudAMQP's beginners' guide), Try It (CloudAMQP's "stop the worker"
  model), Service Cards (Railway), Fan-out (Supabase's broadcast card),
  Watch It Run (Temporal's recovery demo), Blocks (Encore). Checked against
  the demo before offering Try It: its queues and messages are durable and
  the worker acknowledges a message only after handling it, so saves do
  wait in the queue while the worker is stopped.
- **Recommended:** Two Screens, as this page's phone. The case against it:
  what was built is the path, and Two Screens makes the path the small
  print; Envelopes or Service Cards show the architecture better.
- **Chosen:** Two Screens. Built 2026-12-09 as `TwoScreensDiagram.vue`,
  drawn by `ProjectFlowStory.vue` in place of the flowchart and the trace
  log: the app in two browser windows, copied from the demo's own screens
  with made-up names (a "Create New Client" form in the first, the notice
  "Jane Doe updated [SignalR]" and the new row in the second). The trip
  between runs beneath them on wide screens and down between them on
  phones: one line through API, queue, worker, queue and API, solid for the
  part you wait for and dashed for the background, with the same trace ID
  on both messages. "On purpose" stays as it was. Approved 2026-12-09; both
  rounds' mockups and the reference screenshots were deleted then.

## 2026-12-09: Three directions

File: `2026-12-09-three-directions.html`

- **Asked for:** the same picture-first treatment as the agentic and
  vision pages, for a practice project built to prove a distributed system
  could be made to work right.
- **Came back:** three structures using the same words, every claim checked
  against the demo's own code and README (426 commits in ten weeks, five
  services started in order on health checks, 43 tests, one trace ID carried
  from the API to the live update, which goes to every open screen). Solid
  accent marks what you wait for, dashed accent what happens in the
  background:
  - Two Lanes: the agentic page's sibling, figures on a dark band, then the
    five steps of a change split into "right away" and "in the background".
  - The Route: the five services as lanes beside the title, one change drawn
    as a line going down into the background and back up to every screen.
  - The Trace: one change followed hop by hop with its trace ID, then what
    was chosen beside what was left out on purpose.
- **Dropped from the live page:** "used as a teaching and onboarding
  reference", which nothing backs; and the diagram's "ASP.NET 10" (the code
  targets .NET 9).
- **Recommended:** Two Lanes, because its one idea (you don't wait for the
  work) reads at a glance and it matches the agentic page. The case against
  it: it names the services only in small type, so an engineer sees less
  architecture than The Route shows, and The Trace's chose / left-out split
  shows judgment better.
- **Chosen:** a mix of Two Lanes and The Trace, then reworked once built
  (below). Not chosen: The Route.
- **Built, then turned down:** Two Lanes' dark band and lanes table, with a
  "Traced" row under the lanes. It looked too much like the agentic page, and
  the old page's real strength was its flowchart of the message going back
  and forth, which the lanes lost.
- **Built, then replaced by Two Screens (above):** 2026-12-09, as
  `frontend/app/components/ProjectFlowStory.vue` (drawn for a project whose
  content has a `flowStory`) with `MessageFlowDiagram.vue`, since deleted.
  No band: the title and figures open the page
  plainly, then a hand-drawn flowchart replaces the old Mermaid one: browser
  and server as two groups, the command going out along the top and the
  event coming back along the bottom, reads going straight to the database,
  eight numbered steps with a key, and an upright version for phones. Then
  the trace drawn as a log, the same ID on every hop; then "On purpose":
  each choice set against what it was chosen over and why, and what was left
  out until it's needed. The mix wasn't mocked first; the built page is its
  review.
- **Checked against the code while building:** validation happens in the
  API before anything is queued, not in the worker; the live update does
  carry the client's data, which the screen uses only for its notice before
  reading the list again.
