<template>
  <div class="space-y-12">
    <SectionHeader title="About" subtitle="How I think about AI, systems, and solving hard problems" />

    <div class="max-w-3xl space-y-6 text-[17px] leading-relaxed">
      <p>
        I like taking messy or ambiguous problems and turning them into things that ship. I think in terms of flows, boundaries, and long-term
        correctness, and I am usually the person who can pull a tangled situation into a diagram that finally makes it click. I question my own
        assumptions often, and I would rather reshape an idea early than force a design that does not hold up over time.
      </p>

      <p>
        I've spent more than twenty years in technology, and the shape of the work has changed more than once. I started in hospital IT, at a system
        that grew to six acute care hospitals, and one of the first things I built was a bad debt tracker. Every hospital's CFO spent days on weekly
        and monthly bad debt reports for the central business office; once I'd mapped where each number came from and automated the gathering, a
        report took under an hour. I went on to run about 50 technology projects a year across all six, including IT delivery for a new electronic
        medical record system used by more than 2,000 people. That meant budgets, contractors, timelines, procurement, and regular status and budget
        reviews with the executive team, all under HIPAA and Sarbanes-Oxley, where being able to show your work matters as much as doing it. Along
        the way I mapped how projects, change requests, procurement and downtime actually moved across the six facilities, and built the platform that
        took them off paper and email. I learned early that most technology decisions are really business decisions in disguise.
      </p>

      <p>
        After that I went deep on engineering: four years on a distributed systems product, working on messaging reliability, transport internals,
        a front-end platform migration, and the testing architecture underneath it. That is where I learned what it costs to get reliability right,
        and what it costs to get it wrong.
      </p>

      <p>
        More recently I've been building products end to end: a cross-platform mobile application with an on-device computer vision pipeline for an
        early-stage company, and a bilingual team platform running on edge infrastructure with a Postgres backend. Both meant owning the whole thing:
        architecture, production deployment, infrastructure and cost model. For the vision product, I also wrote the market analysis presented to the
        company's board.
      </p>

      <p>
        Today my own practice runs on an agentic AI system I built as a Claude Code plugin: workflows written down once for the model to follow,
        guardrails in plain code wherever a rule is enough, evaluations that test the agent itself, and a person approving everything that ships. I've
        also used ChatGPT, GitHub Copilot, and Claude in Microsoft Office in day-to-day work. What carries over to any team is that the value isn't in
        a clever prompt. It comes from mapping the work first, deciding which steps need judgment and which need a rule, and testing the AI like any
        other system.
      </p>

      <p>
        The thread running through all of it: money goes where the work needs it, when it needs it. I don't pay for a service before there's a real
        use for it, and when the use arrives, I buy it. Before choosing how something is built, I work out what it will cost as use grows. For an
        early-stage company proving an idea, that meant running the vision model on the phone, so each scan cost nothing extra.
      </p>
    </div>

    <div class="max-w-3xl space-y-4">
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        What I'm good at
      </h2>
      <ul class="space-y-3 text-[17px] leading-relaxed">
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Finding where AI genuinely improves a team's work, and where a plain rule or a better process does the job instead
        </li>
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Testing software and AI so a regression fails a test, not the people who rely on it
        </li>
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Owning a product end to end, from architecture and infrastructure through the cost model and the case made to the people funding it
        </li>
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Finding the real problem when the goal is unclear and the work crosses several teams
        </li>
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Translating between the people doing the work, technical teams and leadership, which is where most technology organizations actually fail
        </li>
        <li class="flex gap-3">
          <span class="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Deciding what to build, what to buy, and what to leave alone
        </li>
      </ul>
    </div>

    <div class="max-w-3xl space-y-4">
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        What I'm looking for next
      </h2>
      <p class="text-[17px] leading-relaxed">
        I'm looking for applied AI roles: finding where AI genuinely helps a team, building it so people can trust it, and testing it like any other
        system. I'm most useful where someone needs to sit between the people doing the work, the engineering, and the leaders paying for both. I work
        well independently and still want a small group of peers to think out loud with. If you need someone who digs into the hard parts, makes
        systems understandable, and solves problems without unnecessary noise, that is where I do my best work.
      </p>
    </div>

    <ResumeDownloadCard />
  </div>
</template>
