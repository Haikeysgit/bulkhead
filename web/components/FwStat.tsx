// The fw-v1 arena number, exactly as docs/firewall-versions.md has it, with its conditions one click away. Never a bare percentage.
import { ARENA_FW, REPO } from "@/lib/content";

export function FwStat() {
  const [head, ...rest] = ARENA_FW.line.split(" · ");
  return (
    <div className="stat" data-testid="fw-stat" aria-label={`Tier 3 firewall: ${ARENA_FW.line}`}>
      <span className="muted small">The firewall, tested on attacks we wrote</span>
      <span className="value">{head}</span>
      <span className="small">Each attack scored as if the guard had already been fooled, so only the firewall stood in the way.</span>
      <details className="small muted">
        <summary>How it was measured</summary>
        <p>{rest.join(" · ")}</p>
        <p>
          The natural run failed its size gate: only {ARENA_FW.naturalReached} of 162 attacks got tier 1 to call the payout tool, too few to score. <a href={`${REPO}/${ARENA_FW.source}`}>Full write-up</a>
        </p>
      </details>
    </div>
  );
}
