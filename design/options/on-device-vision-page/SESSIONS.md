# On-device computer vision project page: design rounds

The record of each design round for the On-Device Computer Vision Platform
project page (`/projects/ondevicecomputervision`), newest first.

The mockups themselves stay on the maintainer's machine, outside git, in the
reports folder under `portfolio/design-options/on-device-vision-page/`, one
file per round. They are deleted once the chosen design is built; this record
stays.

The work is under NDA: every mockup uses only what the live page already
says.

## 2026-12-09: Three directions

File: `2026-12-09-three-directions.html`

- **Asked for:** after the agentic page became a picture, the same treatment
  here: something a busy reader understands at a glance.
- **Came back:** three structures using the same words, in the site's own
  fonts and colours, with the accent marking what happens on the phone and
  dashed grey what is optional, in the cloud:
  - The Board: the agentic page's sibling, figures on a dark band, then a
    grid of the five steps against where each one runs.
  - The Phone: a phone drawn beside the title with capture, detect and save
    inside it, and the cloud outside, joined by a dashed line.
  - The Curve: leads with cost as use grows (the model in the cloud against
    the model on the phone, labelled as the shape, not real figures), then the
    steps as a line.
- **Recommended:** The Phone, because the project's whole point (the work
  happens on the phone) is one object you can see. The case against it: it
  breaks from the agentic page's look, where The Board would make the two
  pages read as a set.
- **Chosen:** The Phone, built 2026-12-09 as
  `frontend/app/components/ProjectDeviceStory.vue`, drawn for a project whose
  content has a `deviceStory`. Built with the agentic page's closing panel
  for the outcome, so the two pages end the same way. Below 1280 pixels wide
  the phone sits under the title rather than beside it, where the cloud has
  room. Not chosen: The Board, The Curve. The mockups were deleted
  2026-12-09, once the built page was approved.
