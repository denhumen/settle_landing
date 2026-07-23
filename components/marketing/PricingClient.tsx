"use client";

import { useState } from "react";
import { APP_URL } from "@/lib/config";
import { CountUp } from "@/components/marketing/CountUp";
import { Reveal } from "@/components/marketing/Reveal";

const FAQ = [
  {
    q: "Do I need a card?",
    a: "No — Google sign-in only. The free plan never asks for payment details.",
  },
  {
    q: "What counts as a dump?",
    a: "One parse of one brain dump, any length. Edits to the tasks it produces are free and unlimited.",
  },
  {
    q: "Can I cancel?",
    a: "Anytime. Your tasks and plans stay yours on the free plan.",
  },
  {
    q: "Who sees my tasks?",
    a: "Only you. Your dumps and plans are private to your account.",
  },
  {
    q: "Is my voice recording stored?",
    a: "No. Audio is transcribed and immediately discarded — only the text you review lands in your dump.",
  },
  {
    q: "Does it work on mobile?",
    a: "Yes — the web app is mobile-first, so the planner works wherever your head is.",
  },
];

function Check() {
  return (
    <svg
      className="mt-1 h-4 w-4 shrink-0 text-mint"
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
  );
}

export function PricingClient() {
  const [yearly, setYearly] = useState(true);
  const [notified, setNotified] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
      {/* Billing toggle */}
      <Reveal>
        <div className="flex justify-center">
          <div
            role="radiogroup"
            aria-label="Billing period"
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white p-1"
          >
            <button
              role="radio"
              aria-checked={!yearly}
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                !yearly ? "bg-cloud text-brand-deep" : "text-ink/60 hover:text-ink"
              }`}
            >
              Monthly
            </button>
            <button
              role="radio"
              aria-checked={yearly}
              onClick={() => setYearly(true)}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                yearly ? "bg-cloud text-brand-deep" : "text-ink/60 hover:text-ink"
              }`}
            >
              Yearly
              <CountUp to={33} prefix="−" suffix="%" className="text-xs text-sunrise" />
            </button>
          </div>
        </div>
      </Reveal>

      {/* Plans */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-white p-7">
            <h2 className="font-display text-xl font-extrabold text-ink">Free</h2>
            <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink">
              $0
            </p>
            <p className="mt-1 text-sm text-ink/50">forever</p>
            <ul className="mt-6 space-y-3 text-[15px] text-ink/75">
              <li className="flex gap-2.5">
                <Check /> 10 AI brain dumps a month
              </li>
              <li className="flex gap-2.5">
                <Check /> Voice input — speak your dump
              </li>
              <li className="flex gap-2.5">
                <Check /> Unlimited tasks, views, drag &amp; drop
              </li>
            </ul>
            <a
              href={APP_URL}
              className="mt-8 block rounded-full border border-line py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-cloud"
            >
              Start free
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-full scale-[1.02] rounded-2xl border-2 border-brand bg-white p-7 shadow-xl shadow-brand/10">
            <span className="absolute -top-3 right-6 rounded-full bg-sunrise px-3 py-1 text-xs font-bold text-white">
              Coming soon
            </span>
            <h2 className="font-display text-xl font-extrabold text-ink">Pro</h2>
            <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink">
              {yearly ? "$4" : "$6"}
              <span className="text-base font-bold text-ink/50">/mo</span>
            </p>
            <p className="mt-1 text-sm text-ink/50">
              {yearly ? "billed yearly" : "month-to-month"}
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-ink/75">
              <li className="flex gap-2.5">
                <Check /> Unlimited AI dumps
              </li>
              <li className="flex gap-2.5">
                <Check /> Priority support
              </li>
              <li className="flex gap-2.5">
                <Check /> Future AI features first
              </li>
            </ul>
            {notified ? (
              <p className="mt-8 rounded-full bg-mint/10 py-3 text-center text-sm font-semibold text-ink/80">
                <span className="text-mint">✓</span> We’ll let you know when Pro
                launches.
              </p>
            ) : (
              <button
                onClick={() => setNotified(true)}
                className="btn-hero mt-8 block w-full rounded-full py-3 text-center text-sm font-semibold text-white"
              >
                Notify me
              </button>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <p className="mt-8 text-center text-sm text-ink/60">
          The planner is free forever. You only ever pay for unlimited AI.
        </p>
      </Reveal>

      {/* FAQ */}
      <div className="mt-20">
        <Reveal>
          <h2 className="text-center font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
            Questions, answered
          </h2>
        </Reveal>
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
          {FAQ.map((item, i) => {
            const open = openFaq === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-medium text-ink">{item.q}</span>
                  <span
                    className={`text-ink/40 transition-transform duration-200 ${
                      open ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-4 text-[15px] leading-relaxed text-ink/70">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
