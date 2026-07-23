import Link from "next/link";
import { APP_URL } from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-night">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row md:px-8">
        <div className="flex items-center gap-4">
          <span className="font-display text-lg font-extrabold text-night-text">
            Settle
          </span>
          <span className="text-sm text-night-muted">© 2026 Settle</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-night-muted">
          <Link href="/pricing" className="transition-colors hover:text-night-text">
            Pricing
          </Link>
          <a href={APP_URL} className="transition-colors hover:text-night-text">
            Log in
          </a>
          <a
            href="mailto:hello@settle.app"
            className="transition-colors hover:text-night-text"
          >
            hello@settle.app
          </a>
        </div>
      </div>
    </footer>
  );
}
