// The deployed Settle app — every "Try it" / "Log in" CTA points here.
// Set NEXT_PUBLIC_APP_URL in .env.local (and in the host's env settings before
// deploying: NEXT_PUBLIC_ vars are baked in at build time).
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
