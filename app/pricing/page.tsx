import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { PricingClient } from "@/components/marketing/PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Settle",
  description:
    "The planner is free forever. You only ever pay for unlimited AI brain dumps.",
};

export default function PricingPage() {
  return (
    <div className="flex flex-1 flex-col bg-paper">
      <Nav />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-5 pt-16 pb-10 text-center md:px-8 lg:pt-24">
          <h1 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
            Simple, honest pricing
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink/70">
            Start free. Upgrade only if your head produces more chaos than ten
            dumps a month can hold.
          </p>
        </div>
        <PricingClient />
      </main>
      <Footer />
    </div>
  );
}
