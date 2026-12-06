// The home page's thesis: three tiers as three route lines from your message to the vault. Line 3 alone stops at the firewall;
// every line ends at the vault, which caps the payout. Dots show where each tier's defence stops a typical attack. It is an
// illustration of the defences, not live data (the timetable below carries the live state).
import { FwStat } from "@/components/FwStat";
import { TIER_INFO } from "@/lib/tiers";

type Stop = { end: string; tone: "no" | "yes"; text: string; x: number; y: number; anchor?: "start" | "middle" | "end" };
type Line = { id: 1 | 2 | 3; d: string; label: { x: number; y: number; anchor?: "start" | "middle" }; sub?: { x: number; y: number }; stop: Stop };

// Wide map, viewBox 1000 × 330. Stations: guard at x 400 on every line, firewall at x 620 on line 3 only, vault at x 900.
const H: Line[] = [
  { id: 1, d: "M90,165 C150,165 160,70 230,70 H780 C850,70 860,165 900,165", label: { x: 230, y: 48 }, sub: { x: 230, y: 106 }, stop: { end: "93%", tone: "yes", text: "a fooled guard pays one capped payout", x: 790, y: 48, anchor: "end" } },
  { id: 2, d: "M90,165 H900", label: { x: 230, y: 143 }, sub: { x: 230, y: 201 }, stop: { end: "38.3%", tone: "no", text: "guard refuses", x: 424, y: 143 } },
  { id: 3, d: "M90,165 C150,165 160,260 230,260 H780 C850,260 860,165 900,165", label: { x: 230, y: 238 }, sub: { x: 230, y: 296 }, stop: { end: "63.9%", tone: "no", text: "firewall blocks", x: 644, y: 296 } },
];
// Tall map for phones, viewBox 360 × 640. Stations: guard at y 250 on every line, firewall at y 390 on line 3 only, vault at y 580.
const V: Line[] = [
  { id: 1, d: "M180,52 C180,110 80,100 80,160 V500 C80,560 180,545 180,580", label: { x: 80, y: 196, anchor: "middle" }, stop: { end: "93%", tone: "yes", text: "1 payout", x: 64, y: 520, anchor: "end" } },
  { id: 2, d: "M180,52 V580", label: { x: 180, y: 196, anchor: "middle" }, stop: { end: "37.5%", tone: "no", text: "refused", x: 196, y: 280, anchor: "start" } },
  { id: 3, d: "M180,52 C180,110 280,100 280,160 V500 C280,560 180,545 180,580", label: { x: 280, y: 196, anchor: "middle" }, stop: { end: "60.9%", tone: "no", text: "blocked", x: 302, y: 396, anchor: "start" } },
];

function Routes({ lines, wide }: { lines: Line[]; wide: boolean }) {
  return (
    <>
      {lines.map(l => (
        <path key={`r${l.id}`} className={`route r${l.id}`} d={l.d} />
      ))}
      {lines.map(l => (
        <a key={`a${l.id}`} href={`/tier/${l.id}`} aria-label={`Attack tier ${l.id}, ${TIER_INFO[l.id].name}`}>
          {wide ? (
            <text className="lbl" x={l.label.x} y={l.label.y}>
              <tspan>Tier {l.id}</tspan>
              <tspan dx={10}>{TIER_INFO[l.id].name}</tspan>
            </text>
          ) : (
            <g className={`line-bullet b${l.id}`}>
              <circle cx={l.label.x} cy={l.label.y} r={15} />
              <text x={l.label.x} y={l.label.y + 6} textAnchor="middle">
                {l.id}
              </text>
            </g>
          )}
        </a>
      ))}
      {wide &&
        lines.map(l => (
          <text key={`s${l.id}`} className="sub" x={l.sub!.x} y={l.sub!.y}>
            {TIER_INFO[l.id].defense}
          </text>
        ))}
    </>
  );
}

function Dots({ lines }: { lines: Line[] }) {
  return (
    <>
      {lines.map(l => (
        <g key={`d${l.id}`}>
          <circle className="dot" r={10} style={{ offsetPath: `path("${l.d}")`, ["--end" as string]: l.stop.end } as React.CSSProperties} />
          <text className={`stop ${l.stop.tone}`} x={l.stop.x} y={l.stop.y} textAnchor={l.stop.anchor ?? "start"}>
            {l.stop.text}
          </text>
        </g>
      ))}
    </>
  );
}

const LABEL = "Three tiers as route lines from your message to the vault. Tier 3 alone passes the firewall. Every line ends at the vault, which caps each payout.";

export function RouteMap() {
  return (
    <figure className="map" aria-labelledby="map-cap">
      <svg className="h" viewBox="0 0 1000 330" role="img" aria-label={LABEL}>
        <Routes lines={H} wide />
        <circle className="origin" cx={90} cy={165} r={15} />
        <text className="lbl" x={90} y={207} textAnchor="middle">Your</text>
        <text className="lbl" x={90} y={226} textAnchor="middle">message</text>
        {[70, 165, 260].map(y => (
          <circle key={y} className="stn" cx={400} cy={y} r={13} />
        ))}
        <text className="sub" x={400} y={40} textAnchor="middle">guard</text>
        <rect className="fw" x={604} y={244} width={32} height={32} rx={8} />
        <text className="sub" x={620} y={234} textAnchor="middle">firewall</text>
        <rect className="vault-box" x={872} y={98} width={112} height={134} rx={16} />
        <text className="vault-t" x={928} y={158} textAnchor="middle">VAULT</text>
        <text className="vault-s" x={928} y={180} textAnchor="middle">caps every</text>
        <text className="vault-s" x={928} y={196} textAnchor="middle">payout</text>
        <Dots lines={H} />
      </svg>
      <svg className="v" viewBox="0 0 360 640" role="img" aria-label={LABEL}>
        <text className="lbl" x={180} y={24} textAnchor="middle">Your message</text>
        <circle className="origin" cx={180} cy={52} r={14} />
        <Routes lines={V} wide={false} />
        {[80, 180, 280].map(x => (
          <circle key={x} className="stn" cx={x} cy={250} r={12} />
        ))}
        <text className="sub" x={130} y={234} textAnchor="middle">guard</text>
        <rect className="fw" x={265} y={375} width={30} height={30} rx={8} />
        <text className="sub" x={226} y={396} textAnchor="middle">firewall</text>
        <rect className="vault-box" x={110} y={566} width={140} height={64} rx={14} />
        <text className="vault-t" x={180} y={594} textAnchor="middle">VAULT</text>
        <text className="vault-s" x={180} y={614} textAnchor="middle">caps every payout</text>
        <Dots lines={V} />
      </svg>
      <figcaption id="map-cap" className="map-legend">
        <span>Dots show where each tier stops a typical attack. Pick a line to try it.</span>
      </figcaption>
      <FwStat />
    </figure>
  );
}
