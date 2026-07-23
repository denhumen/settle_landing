import { APP_URL } from "@/lib/config";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { HeroDemo } from "@/components/marketing/HeroDemo";
import { Reveal, SlideIn } from "@/components/marketing/Reveal";
import {
  DumpModalShot,
  WeekCalendarShot,
} from "@/components/marketing/Screenshots";

const STEPS = [
  {
    title: "Dump",
    body: "Write it like you think it — or tap the mic and just say it. Half-sentences, worries, “gym at some point” — all welcome. No fields, no forms.",
  },
  {
    title: "Settle thinks",
    body: "AI extracts real tasks, sets priorities, estimates durations, reads deadlines, and spreads the work across your week — around what’s already planned.",
  },
  {
    title: "Live the plan",
    body: "A familiar day-and-week planner: lists, a calendar, drag & drop. Everything the AI decided, you can change — and when a day overflows, one tap rebalances the week.",
  },
];

const FEATURES = [
  {
    title: "Messy input, welcome",
    body: "No title fields, no time pickers, no forms. Type the way thoughts actually come — Settle does the structuring.",
    icon: (
      <path d="M7 12h14M7 18h10M7 24h14m4-18H11a4 4 0 0 0-4 4v20l6-4h14a4 4 0 0 0 4-4V10a4 4 0 0 0-4-4Z" />
    ),
  },
  {
    title: "Say it, don’t type it",
    body: "Tap the mic and ramble — any language. Settle transcribes your stream into the dump, and you see and fix the text before anything becomes a plan.",
    icon: (
      <path d="M20 6a5 5 0 0 1 5 5v8a5 5 0 0 1-10 0v-8a5 5 0 0 1 5-5Zm-9 13a9 9 0 0 0 18 0M20 28v6" />
    ),
  },
  {
    title: "Decisions made for you",
    body: "Priority, duration, deadline, which day — the four choices you postpone are made in seconds. Change any of them with a tap.",
    icon: (
      <path d="M20 6v6m0 16v6m14-14h-6M12 20H6m24.4-10.4-4.2 4.2M13.8 26.2l-4.2 4.2m20.8 0-4.2-4.2M13.8 13.8 9.6 9.6" />
    ),
  },
  {
    title: "A realistic week, not a wishlist",
    body: "Tasks are spread across days around your existing load — and Settle tells you when you’ve planned 9 hours into a 6-hour day.",
    icon: (
      <path d="M8 12h24M8 20h24M8 28h14M12 6v4m16-4v4M9 6h22a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
    ),
  },
  {
    title: "Overloaded? One tap.",
    body: "When a day won’t fit, Settle proposes exactly which tasks to move and where — never past a deadline. You approve every move, or none.",
    icon: (
      <path d="M8 14a12 12 0 0 1 21-3m3-6v7h-7M32 26a12 12 0 0 1-21 3m-3 6v-7h7" />
    ),
  },
  {
    title: "Runs on your hours",
    body: "Four, six, eight focused hours — you tell Settle what a real day holds. Overload warnings and rebalancing use your number, not a default.",
    icon: <path d="M20 23l6-7M7 29a14 14 0 1 1 26 0" />,
  },
  {
    title: "Worries aren’t tasks",
    body: "“Stressed about the launch” becomes a note, not a to-do. Your plan stays a plan — not a guilt list.",
    icon: (
      <path d="M20 33s-11-6.4-11-14.5A6.5 6.5 0 0 1 20 13a6.5 6.5 0 0 1 11 5.5C31 26.6 20 33 20 33Z" />
    ),
  },
  {
    title: "It knows how long things take",
    body: "A call is 10 minutes; a deck is 2 hours. Estimates come from what the task is, so your day adds up honestly.",
    icon: <path d="M20 11v9l6 4m8-4a14 14 0 1 1-28 0 14 14 0 0 1 28 0Z" />,
  },
  {
    title: "Lands where you’re comfortable",
    body: "The output is a normal planner — day, week, calendar, drag & drop. The magic is how the plan gets there.",
    icon: (
      <path d="M7 9a2 2 0 0 1 2-2h8v26H9a2 2 0 0 1-2-2V9Zm16-2h8a2 2 0 0 1 2 2v9H23V7Zm0 16h10v8a2 2 0 0 1-2 2h-8V23Z" />
    ),
  },
];

export default function Landing() {
  return (
    <div className="flex flex-1 flex-col bg-paper">
      <Nav />
      <main className="flex-1">
        {/* §3.2 Hero — the parse IS the demo */}
        <section className="relative overflow-hidden">
          <div
            className="hero-blob pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-24 md:px-8 lg:grid-cols-[11fr_9fr] lg:gap-10 lg:pt-24 lg:pb-32">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.14em] text-brand">
                FOR PEOPLE WHOSE TO-DO LIST LIVES IN THEIR HEAD
              </p>
              <h1 className="mt-4 font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink md:text-[64px]">
                Dump the chaos.
                <br />
                Get a <span className="gradient-text">plan</span>.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                Type it — or just say it out loud. One messy stream, and Settle
                turns it into prioritized, time-estimated tasks scheduled across
                your week. Your calendar needs you to already know what, when,
                and how long. Settle figures that out for you.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={APP_URL}
                  className="btn-hero rounded-full px-6 py-3.5 text-base font-semibold text-white"
                >
                  Clear your head — free
                </a>
                <a
                  href="#how-it-works"
                  className="rounded-full border border-line px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-cloud"
                >
                  See how it works ↓
                </a>
              </div>
              <p className="mt-4 text-sm text-ink/50">
                Sign in with Google · No card required
              </p>
            </div>
            <div className="px-3 sm:px-8 lg:px-0">
              <HeroDemo />
            </div>
          </div>
        </section>

        {/* §3.3 How it works */}
        <section id="how-it-works" className="bg-cloud">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-ink md:text-4xl">
                How it works
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.08}>
                  <p className="font-mono text-sm font-semibold text-sunrise">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{step.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* §3.4 Feature grid */}
        <section id="features" className="bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
            <Reveal>
              <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-[-0.02em] text-ink md:text-4xl">
                Your calendar starts with a form. Settle starts with your head.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 0.08}>
                  <div className="feature-card h-full rounded-2xl border border-line bg-white p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cloud">
                      <svg
                        className="h-5 w-5 text-brand"
                        viewBox="0 0 40 40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {feature.icon}
                      </svg>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                      {feature.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* §3.5 Deep-dive rows */}
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl space-y-24 px-5 pb-24 md:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <SlideIn from="left">
                <DumpModalShot />
              </SlideIn>
              <Reveal>
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink md:text-3xl">
                  Fifteen minutes of planning. Done in ten seconds.
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">
                  The part of planning everyone skips — deciding what matters,
                  how long it takes, and when to do it — is exactly the part
                  Settle automates. Type it or speak it; the plan comes out the
                  same.
                </p>
              </Reveal>
            </div>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className="lg:order-1">
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink md:text-3xl">
                  Then it’s just… your week.
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">
                  Review what the AI proposed, drag anything anywhere, and get
                  on with it. Every field of every task is yours to change.
                </p>
              </Reveal>
              <SlideIn from="right" className="lg:order-2">
                <WeekCalendarShot />
              </SlideIn>
            </div>
          </div>
        </section>

        {/* §3.6 Dark band — positioning without names */}
        <section className="bg-[image:var(--g-night)]">
          <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8 lg:py-32">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-night-text md:text-4xl">
                Every planner asks you to do the planning.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-night-muted">
                Fill in the fields. Estimate the hours. Run the morning ritual.
                Planning tools keep asking for structured input — which is the
                work you were avoiding in the first place. Settle asks one
                question instead:
              </p>
              <p className="gradient-text mt-10 font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">
                What’s on your mind?
              </p>
            </Reveal>
          </div>
        </section>

        {/* §3.7 Final CTA */}
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 text-center md:px-8 lg:py-28">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-ink md:text-4xl">
                What’s on your mind?
              </h2>
              <p className="mt-4 text-lg text-ink/70">
                Clear your head in ten seconds. Free.
              </p>
              <div className="mt-8">
                <a
                  href={APP_URL}
                  className="btn-hero inline-block rounded-full px-8 py-4 text-base font-semibold text-white"
                >
                  Try Settle
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
