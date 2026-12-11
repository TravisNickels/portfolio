# Hospital automation pages: design rounds

The record of each design round for the pages about the hospital
automations, the Bad Debt Tracker (`/projects/baddebttracker`) and ER
Physician Billing (`/projects/erphysicianbilling`), newest first.

## 2026-12-11: ER Physician Billing, the same layout

- **Asked for:** its own page for the emergency physician billing automation
  (his choice over one page for all the automations). About five people at
  each hospital took roughly a week to print, match and ship every ER visit's
  charts to the physicians' billing company; it became an unattended run of
  two to three hours per hospital. How it ran comes from the project's 2006
  proposal, flow chart and code.
- **Chosen:** the same layout as the Bad Debt Tracker, without a round. Its
  swimlane is one night's charts (the automation, the billing company,
  Admitting's managers), the first on the site with an exception: a chart
  missing one of its three documents goes to the overdue list. The billing
  company and the imaging system's vendor aren't named. Its card goes third,
  after the project tracker, as the biggest time saving. The Client Manager
  Demo's card stopped being drawn wide, so the cards pair up evenly. Built
  2026-12-11.

## 2026-12-11: Bad Debt Tracker, corrected from the 2006 files

- **Asked for:** the page made true to the project's files once they were
  read: the numbers came from the data warehouse's aged trial balance, every
  account sorted by how long it had gone unpaid, and the CFO entered only the
  budget and a percentage for each financial class. It began as a desktop
  program; he moved it to the web in a weekend so updates stopped meaning a
  reinstall on every CFO's PC. The reporting tool was DevExpress.
- **Chosen:** the same page, its drawing and lists rewritten to match, with
  two more figures (the five groups by days unpaid; the weekend move to the
  web).

## 2026-12-11: Bad Debt Tracker, the project tracker's layout

- **Asked for:** a page for the finance reporting tool, once its details were
  given: every hospital's CFO owed the central business office a weekly and a
  monthly bad debt report, from a standardized file, and putting each together
  took days. He mapped where each number came from; Macro Express pulled the
  numbers that lived in other reports, a web form took only what the CFO knew,
  and the tracker did the math and produced the reports. Afterwards a report
  took under an hour.
- **Chosen:** the Multi-Facility Project Tracker page's layout
  (`ProjectMapStory.vue`), without a round, so the hospital projects read
  alike: the figures, one report's path as a swimlane, what was mapped, how it
  was built, and the lesson. No original maps survive, so that section is left
  out. For it the swimlane learned to draw a short process: never larger than
  its own size, no room above the bands unless a line runs back over them, and
  no "sent back" key when nothing is sent back. Built 2026-12-11.
