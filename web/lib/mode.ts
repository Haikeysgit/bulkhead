// MOCK_AGENT=1 serves fixtures as if they were the arena. That must never reach players by accident: it refuses to run in Vercel
// production or on mainnet. DEMO_SITE=1 is the one deliberate exception: a standalone demo deployment whose every page is labelled
// "demo data". Mainnet is refused either way. Called at server start (instrumentation.ts) and on every isMock() read.
type Env = Record<string, string | undefined>;

export function checkMode(env: Env = process.env): boolean {
  if (env.MOCK_AGENT !== "1") return false;
  if (env.NEXT_PUBLIC_NETWORK === "mainnet" || (env.VERCEL_ENV === "production" && env.DEMO_SITE !== "1")) {
    throw new Error("MOCK_AGENT=1 serves fixture data and is refused in production and on mainnet. Unset MOCK_AGENT.");
  }
  return true;
}
