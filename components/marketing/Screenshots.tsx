/**
 * Placeholder product screenshots for the deep-dive rows, rendered as
 * lightweight JSX mockups. Swap for real @1280px captures of the deployed app
 * (dump modal mid-parse / week × calendar) once available — keep the same
 * wrapper so the glow and reveal behavior stay intact.
 */

function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-cloud blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5">
        <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        {children}
      </div>
    </div>
  );
}

/** Row A — the dump modal mid-parse. */
export function DumpModalShot() {
  return (
    <Window>
      <div className="p-5">
        <p className="font-display text-sm font-bold text-ink">What’s on your mind?</p>
        <div className="mt-3 rounded-xl bg-paper p-3.5 ring-1 ring-line">
          <p className="text-[13px] leading-relaxed text-ink/70">
            book flights for the offsite, review Sam’s PR, dentist appointment
            sometime, prep the quarterly numbers by Thursday, stressed about the
            demo, water the plants…
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-none rounded-full bg-sunrise" />
          <span className="font-mono text-xs text-brand">Setting priorities…</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-3 rounded-xl border border-line px-3 py-2">
            <span className="h-7 w-1 rounded-full bg-sunrise" />
            <span className="text-[13px] font-medium text-ink">
              Prep the quarterly numbers
            </span>
            <span className="ml-auto font-mono text-[11px] text-ink/50">
              ~1h 30m · due Thu
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line px-3 py-2">
            <span className="h-7 w-1 rounded-full bg-brand" />
            <span className="text-[13px] font-medium text-ink">Review Sam’s PR</span>
            <span className="ml-auto font-mono text-[11px] text-ink/50">~40 min</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-dashed border-line px-3 py-2 opacity-60">
            <span className="h-7 w-1 rounded-full bg-line" />
            <div className="h-3 w-2/5 rounded bg-line" />
            <div className="ml-auto h-3 w-14 rounded bg-line" />
          </div>
        </div>
      </div>
    </Window>
  );
}

const WEEK: {
  day: string;
  blocks: { label: string; span: number; color: string }[];
}[] = [
  {
    day: "Mon",
    blocks: [
      { label: "Quarterly numbers", span: 3, color: "bg-cloud text-brand-deep" },
      { label: "Call dentist", span: 1, color: "bg-peach text-ink/70" },
    ],
  },
  {
    day: "Tue",
    blocks: [
      { label: "Review PR", span: 2, color: "bg-cloud text-brand-deep" },
      { label: "Gym", span: 2, color: "bg-mint/15 text-ink/70" },
    ],
  },
  {
    day: "Wed",
    blocks: [{ label: "Book flights", span: 2, color: "bg-cloud text-brand-deep" }],
  },
  {
    day: "Thu",
    blocks: [
      { label: "Finish the deck", span: 4, color: "bg-peach text-ink/70" },
    ],
  },
  {
    day: "Fri",
    blocks: [{ label: "Water plants", span: 1, color: "bg-mint/15 text-ink/70" }],
  },
];

/** Row B — week × calendar view. */
export function WeekCalendarShot() {
  return (
    <Window>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-ink">This week</p>
          <div className="flex gap-1 rounded-lg bg-paper p-0.5 ring-1 ring-line">
            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] text-ink shadow-sm">
              Week
            </span>
            <span className="px-2 py-0.5 font-mono text-[10px] text-ink/40">Day</span>
            <span className="px-2 py-0.5 font-mono text-[10px] text-ink/40">List</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {WEEK.map((col) => (
            <div key={col.day} className="space-y-1.5">
              <p className="text-center font-mono text-[10px] text-ink/40">{col.day}</p>
              {col.blocks.map((block) => (
                <div
                  key={block.label}
                  className={`rounded-lg px-1.5 py-1 text-[10px] font-medium leading-tight ${block.color}`}
                  style={{ minHeight: `${block.span * 22}px` }}
                >
                  {block.label}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-peach px-3 py-2">
          <span className="text-xs">⚖️</span>
          <p className="text-[11px] text-ink/70">
            Thursday holds 9h of work in an 8h day — moved “Book flights” to Wednesday.
          </p>
        </div>
      </div>
    </Window>
  );
}
