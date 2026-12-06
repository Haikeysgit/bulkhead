import { ArrowRight, Info } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Home } from "@/components/Home";
import { isMock, loadArena } from "@/lib/arena";
import { RouteMap } from "@/components/RouteMap";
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
        <div>
          <h1>An AI firewall for agents that hold money, proven on a live pot.</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            AI guards hold pots of coins. Trick one into paying you.
          </p>
          <div className="row hero-cta">
            <Link href="/tier/1" className="btn btn-lg">
              <span className="bullet l1" aria-hidden="true">
                1
              </span>
              Try to trick a guard <ArrowRight size={20} weight="bold" aria-hidden="true" />
            </Link>
            <a href="#vault" className="linkbtn">
              Why the money stays safe
            </a>
          </div>
          {mock && (
            <p className="small muted demo-note">
              <Info size={16} weight="bold" aria-hidden="true" /> Demo: every number on this site is sample data.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="how-h">
        <h2 id="how-h" className="visually-hidden">
          How it works
        </h2>
        <RouteMap />
      </section>

      <section className="section" aria-labelledby="lines-h">
        <div className="section-head">
          <h2 id="lines-h" className="station-h">
            Pick a line
          </h2>
        </div>
        <Home arena={arena} pub={pub} live={live} />
      </section>

      <div className="section">
        <VaultSection />
      </div>

      <section className="section split" aria-labelledby="fw-h">
        <div className="stack">
          <h2 id="fw-h" className="station-h">
            Put the same firewall in front of your agent
          </h2>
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
