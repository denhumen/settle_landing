"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DUMP =
  "call the dentist, finish the deck by Friday, gym at some point, reply to Anna, buy milk, kinda worried about the deadline…";

const STATUS_LINES = ["Reading…", "Setting priorities…", "Building your plan…"];

const TASKS = [
  { title: "Finish the deck", meta: "~2h · due Fri", priority: "high" },
  { title: "Call the dentist", meta: "~10 min", priority: "medium" },
  { title: "Reply to Anna", meta: "~10 min", priority: "medium" },
  { title: "Buy milk", meta: "~15 min", priority: "low" },
  { title: "Gym", meta: "~45 min · this week", priority: "low" },
] as const;

const PRIORITY_COLOR: Record<string, string> = {
  high: "bg-sunrise",
  medium: "bg-brand",
  low: "bg-line",
};

// Chip target: Today · 4 tasks · 2h 35m (deck 2h + dentist 10 + Anna 10 + milk 15)
const CHIP_TASKS = 4;
const CHIP_MINUTES = 155;

type Phase = "typing" | "parsing" | "cards" | "done" | "fade";

function formatMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${m.toString().padStart(2, "0")}m` : `${m}m`;
}

function TodayChip({ active }: { active: boolean }) {
  const [progress, setProgress] = useState(active ? 1 : 0);

  useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 800, 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-cloud px-3 py-1.5 font-mono text-xs text-brand-deep">
      <span className="h-1.5 w-1.5 rounded-full bg-sunrise" />
      Today · {Math.round(CHIP_TASKS * progress)} tasks ·{" "}
      {formatMinutes(Math.round(CHIP_MINUTES * progress))}
    </div>
  );
}

function TaskCard({ task }: { task: (typeof TASKS)[number] }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
      <span className={`h-8 w-1 rounded-full ${PRIORITY_COLOR[task.priority]}`} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">{task.title}</p>
        <p className="font-mono text-[11px] text-ink/50">{task.meta}</p>
      </div>
    </div>
  );
}

function NoteCard() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-dashed border-mint/60 bg-mint/5 px-3 py-2.5">
      <span className="text-base leading-none">😮‍💨</span>
      <p className="text-[13px] text-ink/70">
        “worried about the deadline” → saved as a note, not a task
      </p>
      <svg
        className="ml-auto h-4 w-4 shrink-0 text-mint"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M2.5 8.5l3.5 3.5 7.5-8" />
      </svg>
    </div>
  );
}

function WeekStripChip() {
  const loads = [55, 80, 40, 65, 30];
  return (
    <div className="flex items-end gap-1.5 rounded-2xl border border-line bg-white/90 px-3 py-2.5 shadow-lg shadow-ink/5 backdrop-blur">
      {["M", "T", "W", "T", "F"].map((day, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div className="flex h-8 w-2 items-end rounded-full bg-cloud">
            <div
              className={`w-full rounded-full ${i === 1 ? "bg-sunrise" : "bg-brand"}`}
              style={{ height: `${loads[i]}%` }}
            />
          </div>
          <span className="font-mono text-[9px] text-ink/40">{day}</span>
        </div>
      ))}
    </div>
  );
}

export function HeroDemo() {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("typing");
  const [chars, setChars] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const [cycle, setCycle] = useState(0);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  const schedule = (fn: () => void, ms: number) => {
    timeouts.current.push(setTimeout(fn, ms));
  };

  // Typing: 35ms/char with jitter
  useEffect(() => {
    if (reduceMotion || phase !== "typing") return;
    if (chars >= DUMP.length) {
      const t = setTimeout(() => setPhase("parsing"), 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setChars((c) => c + 1), 35 + Math.random() * 20);
    return () => clearTimeout(t);
  }, [phase, chars, reduceMotion, cycle]);

  // Parsing statuses → cards → hold → fade → restart (loop ≈ 12s + 4s pause)
  useEffect(() => {
    if (reduceMotion) return;
    timeouts.current = [];
    if (phase === "parsing") {
      schedule(() => setStatusIdx(1), 800);
      schedule(() => setStatusIdx(2), 1700);
      schedule(() => setPhase("cards"), 2600);
    } else if (phase === "cards") {
      schedule(() => setPhase("done"), 2000);
    } else if (phase === "done") {
      schedule(() => setPhase("fade"), 4000);
    } else if (phase === "fade") {
      schedule(() => {
        setChars(0);
        setStatusIdx(0);
        setPhase("typing");
        setCycle((c) => c + 1);
      }, 600);
    }
    const pending = timeouts.current;
    return () => pending.forEach(clearTimeout);
  }, [phase, reduceMotion]);

  // Reduced motion: show the complete final state, no loop.
  const effectivePhase: Phase = reduceMotion ? "done" : phase;
  const typed = reduceMotion ? DUMP : DUMP.slice(0, chars);
  const showCards = effectivePhase === "cards" || effectivePhase === "done";

  return (
    <div className="relative" aria-label="Demo: Settle turns a brain dump into a plan">
      <motion.div
        animate={{ opacity: effectivePhase === "fade" ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl border border-line bg-white p-4 shadow-xl shadow-ink/5 sm:p-5"
      >
        {/* The dump */}
        <div className="rounded-xl bg-paper p-3.5 ring-1 ring-line">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/35">
              What’s on your mind?
            </p>
            {/* The mic — voice input ships in the product; the demo wears it too. */}
            <svg
              className="h-3.5 w-3.5 text-ink/30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden
            >
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
            </svg>
          </div>
          <p className="mt-1.5 min-h-[4.5rem] text-sm leading-relaxed text-ink/80">
            {typed}
            {!reduceMotion && effectivePhase === "typing" && (
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-brand" />
            )}
          </p>
        </div>

        {/* Status line */}
        <div className="mt-3 flex h-5 items-center">
          <AnimatePresence mode="wait">
            {effectivePhase === "parsing" && (
              <motion.p
                key={statusIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 font-mono text-xs text-brand"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sunrise" />
                {STATUS_LINES[statusIdx]}
              </motion.p>
            )}
            {showCards && (
              <motion.div
                key="chip"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <TodayChip active={showCards} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task cards, 60ms stagger */}
        <div className="mt-3 space-y-2">
          {showCards &&
            TASKS.map((task, i) => (
              <motion.div
                key={task.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
              >
                <TaskCard task={task} />
              </motion.div>
            ))}
          {showCards && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: TASKS.length * 0.06, ease: "easeOut" }}
            >
              <NoteCard />
            </motion.div>
          )}
          {!showCards && (
            <div className="space-y-2" aria-hidden>
              {TASKS.map((task) => (
                <div
                  key={task.title}
                  className="h-[54px] rounded-xl border border-dashed border-line/70"
                />
              ))}
              <div className="h-[46px] rounded-xl border border-dashed border-line/70" />
            </div>
          )}
        </div>
      </motion.div>

      {/* Floating chips */}
      <div
        className="chip-bob absolute -top-5 -left-3 rounded-full border border-line bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-lg shadow-ink/5 backdrop-blur sm:-left-8"
        style={{ "--chip-rot": "-3deg", animationDelay: "-1.2s" } as React.CSSProperties}
      >
        ⚡ head → plan in 10 seconds
      </div>
      <div
        className="chip-bob absolute -right-2 top-1/3 rounded-full border border-line bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-lg shadow-ink/5 backdrop-blur sm:-right-7"
        style={{ "--chip-rot": "2deg", animationDelay: "-3.6s" } as React.CSSProperties}
      >
        <span className="mr-1 text-mint">✓</span> priorities set for you
      </div>
      <div
        className="chip-bob absolute -bottom-6 left-6 hidden sm:block"
        style={{ "--chip-rot": "-2deg", animationDelay: "-2.4s" } as React.CSSProperties}
      >
        <WeekStripChip />
      </div>
    </div>
  );
}
