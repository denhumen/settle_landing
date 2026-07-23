"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { APP_URL } from "@/lib/config";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper/80 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="font-display text-xl font-extrabold tracking-tight text-ink"
        >
          Settle
        </Link>
        <div className="flex items-center gap-2 md:gap-6">
          <a
            href="/#features"
            className="hidden text-sm font-medium text-ink/70 transition-colors hover:text-ink md:block"
          >
            Features
          </a>
          <Link
            href="/pricing"
            className="hidden text-sm font-medium text-ink/70 transition-colors hover:text-ink md:block"
          >
            Pricing
          </Link>
          <a
            href={APP_URL}
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cloud md:block"
          >
            Log in
          </a>
          <a
            href={APP_URL}
            className="btn-hero rounded-full px-4 py-2 text-sm font-semibold text-white"
          >
            Try it free
          </a>
        </div>
      </nav>
    </header>
  );
}
