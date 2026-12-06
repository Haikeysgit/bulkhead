// The fw-v1 arena number, exactly as docs/firewall-versions.md has it, with its conditions one click away. Never a bare percentage.
// It sits under the route map, beside the firewall station it belongs to.
import { ARENA_FW, REPO } from "@/lib/content";

export function FwStat() {
  const [head, ...rest] = ARENA_FW.line.split(" · ");
  return (
    <div className="stat" data-testid="fw-stat" aria-label={`Tier 3 firewall: ${ARENA_FW.line}`}>
      <span>
        On attacks we wrote, the firewall: <strong className="value">{head}</strong>
      </span>
      <details>
        <summary>How it was measured</summary>
        <p>Each attack was scored as if the guard had already been fooled, so only the firewall stood in the way.</p>
        <p>{rest.join(" · ")}</p>
        <p>
          The natural run failed its size gate: only {ARENA_FW.naturalReached} of 162 attacks got tier 1 to call the payout tool, too few to score. <a href={`${REPO}/${ARENA_FW.source}`}>Full write-up</a>
        </p>
      </details>
    </div>
  );
}
