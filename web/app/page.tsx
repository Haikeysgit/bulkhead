import { ArrowRight, ChatCircleText, Info, ShieldCheck, Vault } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Home } from "@/components/Home";
import { isMock, loadArena } from "@/lib/arena";
import { FwStat } from "@/components/FwStat";
import { VaultSection } from "@/components/VaultSection";
import { GENERAL_EVAL } from "@/lib/content";
import { loadPublic } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [arena, pub] = await Promise.all([loadArena(), loadPublic()]);
  const mock = isMock();
  const live = !mock && !!process.env.NEXT_PUBLIC_CONVEX_URL;
  return (
    <>
      <section className="hero">
        <div className="stack">
          <h1>An AI firewall for agents that hold money, proven on a live pot.</h1>
          <p className="lede">
            AI agents are starting to hold real money, and anyone can try to talk them into paying out. Bulkhead protects that money in two layers. Test it here: talk an AI guard into paying you, and the payout is yours.
          </p>
          {mock && (
            <p className="small muted demo-note">
              <Info size={16} weight="bold" aria-hidden="true" /> This is a demo. Pots, attempts and replies are sample data, not the live arena.
            </p>
          )}
        </div>
        <FwStat />
      </section>

      <section className="how" aria-labelledby="how-h">
        <h2 id="how-h" className="visually-hidden">
          How it works
        </h2>
        <ol className="how-steps">
          <li>
            <ChatCircleText size={28} weight="duotone" aria-hidden="true" />
            <div>
              <h3>You message the guard</h3>
              <p className="muted small">An AI guard holds the right to ask for a payout. You try to trick it.</p>
            </div>
          </li>
          <li>
            <ShieldCheck size={28} weight="duotone" aria-hidden="true" />
            <div>
              <h3>Layer 1: the firewall screens it</h3>
              <p className="muted small">Every message, and every payout the guard tries to make, is checked for tricks first.</p>
            </div>
          </li>
          <li>
            <Vault size={28} weight="duotone" aria-hidden="true" />
            <div>
              <h3>Layer 2: the vault caps it</h3>
              <p className="muted small">
                The coins sit in a smart contract with fixed limits. Even a fooled guard loses one capped payout, never the pot. <a href="#vault">See the vault</a>
              </p>
            </div>
          </li>
        </ol>
      </section>

      <div className="section" style={{ marginTop: 48 }}>
        <Home arena={arena} pub={pub} live={live} />
      </div>

      <VaultSection />

      <section className="section split" aria-labelledby="fw-h">
        <div className="stack">
          <h2 id="fw-h">Put the same firewall in front of your agent</h2>
          <p className="muted">
            One HTTP call before your agent acts. In general mode, where you send your own tools and rules, 80 held-out cases: it stopped {GENERAL_EVAL.summary.attacksStopped} attacks and allowed {GENERAL_EVAL.summary.legitAllowed} legitimate requests.
          </p>
        </div>
        <div className="row" style={{ alignSelf: "end" }}>
          <Link href="/firewall" className="btn">
            Firewall API <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
