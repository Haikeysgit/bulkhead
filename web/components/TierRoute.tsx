// One tier's route, shown before an attempt: your message, the guard, the firewall (tier 3 only), the vault.
import type { TierId } from "@/lib/links";

export function TierRoute({ tier }: { tier: TierId }) {
  const fw = tier === 3;
  const stops = fw ? [40, 230, 400, 560] : [40, 300, 560];
  const names = fw ? ["Your message", "Guard", "Firewall", "Vault"] : ["Your message", "Guard", "Vault"];
  return (
    <svg className={`tier-route t${tier}`} viewBox="0 0 600 74" role="img" aria-label={`Route for tier ${tier}: ${names.join(", then ")}.`}>
      <path className="route" d="M40,24 H560" />
      {stops.map((x, i) => {
        const last = i === stops.length - 1;
        const isFw = fw && i === 2;
        return (
          <g key={x}>
            {i === 0 ? (
              <circle className="origin" cx={x} cy={24} r={11} />
            ) : last ? (
              <rect className="vault-box" x={x - 26} y={8} width={52} height={32} rx={8} />
            ) : isFw ? (
              <rect className="fw" x={x - 12} y={12} width={24} height={24} rx={6} />
            ) : (
              <circle className="stn" cx={x} cy={24} r={10} />
            )}
            <text className="sub" x={x} y={66} textAnchor={i === 0 ? "start" : last ? "end" : "middle"} dx={i === 0 ? -12 : last ? 26 : 0}>
              {names[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
