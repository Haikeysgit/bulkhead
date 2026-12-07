// One row per claim, each with an icon, a word and the raw value. "Verified" is used only for what the agent's /attestation
// lists under verification.verified; everything under not_verified is labelled so.
import { CheckCircle, Info, MinusCircle, Warning, XCircle } from "@phosphor-icons/react/ssr";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CopyButton, DownloadJson } from "@/components/CopyDownload";
import { Countdown } from "@/components/Countdown";
import { callAgent } from "@/lib/agent";
import { agentRegistration, isMock, loadArena } from "@/lib/arena";
import { broadcastUrl, CHAIN_OF, nearTxUrl } from "@/lib/links";
import { loadPublic } from "@/lib/public-data";
import { span } from "@/lib/tiers";

export const dynamic = "force-dynamic";
export const metadata = { title: "Verify" };

type Attestation = {
  codehash: string;
  checksum: string;
  prompt_sha256: Record<string, string>;
  models: Record<string, string>;
  judge_model: string;
  firewall_version: string;
  mock: boolean;
  agent_account?: string;
  tee?: boolean;
  verification:{ verified: string[]; not_verified: string[] };
};
// ok: a check this page ran and passed. info: a value reported by the agent or the contract, shown so you can compare it.
type Tone = "ok" | "bad" | "none" | "warn" | "info";
const ICON = { ok: CheckCircle, bad: XCircle, none: MinusCircle, warn: Warning, info: Info };
const WORD = { ok: "Passes", bad: "Fails", none: "Not checked", warn: "Needs attention", info: "Reported" };

async function attestation(): Promise<Attestation | null> {
  try {
    const r = await callAgent("/attestation");
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}
// Written by CI at deploy. Absent until there is a published image.
async function imageDigest(): Promise<string | null> {
  try {
    return (await readFile(join(process.cwd(), "public", "image-digest.txt"), "utf8")).trim() || null;
  } catch {
    return null;
  }
}

function Row({ tone, title, children, raw, testId }: { tone: Tone; title: string; children?: React.ReactNode; raw?: unknown; testId?: string }) {
  const I = ICON[tone];
  return (
    <li>
      <I size={20} weight="bold" aria-label={WORD[tone]} className={tone === "ok" ? "ok" : tone === "bad" ? "bad" : tone === "warn" ? "warn" : tone === "info" ? "" : "muted"} />
      <div className="stack" style={{ gap: 6 }}>
        <h3>{title}</h3>
        <div className="small" data-testid={testId}>
          {children}
        </div>
      </div>
      {raw !== undefined && (
        <details>
          <summary>Raw value</summary>
          <pre className="raw">{typeof raw === "string" ? raw : JSON.stringify(raw, null, 2)}</pre>
        </details>
      )}
    </li>
  );
}

const fmtTime = (ms: number) => new Date(ms).toISOString().replace("T", " ").slice(0, 16) + " UTC";

export default async function VerifyPage() {
  const [att, arena, pub, digest] = await Promise.all([attestation(), loadArena(), loadPublic(), imageDigest()]);
  const reg = att?.agent_account ? await agentRegistration(att.agent_account) : undefined;
  const now = Date.now();
  const regValid = reg ? Number(reg.valid_until_ms) > now : reg === null ? false : undefined;
  // The stub registration (testnet, no TEE) carries the all-zero mock measurements.
  const stub = reg ? /^0+$/.test(reg.measurements.rtmrs.mrtd) : false;
  const digestMatch = digest && att ? digest.replace(/^sha256:/, "") === att.codehash.replace(/^sha256:/, "") : null;
  const mismatch = regValid === false || digestMatch === false;
  const cfg = arena.config;
  const tee = att?.tee === true && reg !== undefined && reg !== null && !stub;
  const net = arena.network;

  // Tones, computed once so the summary at the top counts the same rows the page shows.
  const t = {
    cap: (cfg ? "info" : "none") as Tone,
    settings: (!cfg ? "none" : cfg.stub_attestation || cfg.paused || !cfg.locked ? "warn" : "ok") as Tone,
    pending: (arena.pending === null ? "none" : arena.pending.length ? "warn" : "ok") as Tone,
    broadcasts: (pub.pendingBroadcasts === null ? "none" : pub.pendingBroadcasts.length ? "warn" : "ok") as Tone,
    tee: (tee ? "ok" : "warn") as Tone,
    reg: (regValid === false ? "bad" : regValid === true ? "ok" : "none") as Tone,
    digest: (digestMatch === true ? "ok" : digestMatch === false ? "bad" : "none") as Tone,
    model: (!att ? "none" : att.mock || att.verification.not_verified.length ? "warn" : "ok") as Tone,
    prompts: (att ? "info" : "none") as Tone,
    models: (att ? "info" : "none") as Tone,
  };
  // Three rows are not checked by this page yet (keys and code hash): counted as "none".
  const tones: Tone[] = [...Object.values(t), "none", "none", "none"];
  const count = (x: Tone) => tones.filter(v => v === x).length;

  return (
    <div className="stack">
      <header className="stack">
        <h1>Verify</h1>
        <p className="lede">Check Bulkhead&apos;s claims yourself instead of taking our word for it. Start with the vault: it is the part that limits the money. Every row opens to its raw value.</p>
        <p className="summary-line" data-testid="verify-summary">
          <span className="ok">
            <CheckCircle size={16} weight="bold" aria-hidden="true" /> {count("ok")} pass
          </span>
          <span className="warn">
            <Warning size={16} weight="bold" aria-hidden="true" /> {count("warn")} need attention
          </span>
          <span className="bad">
            <XCircle size={16} weight="bold" aria-hidden="true" /> {count("bad")} fail
          </span>
          <span className="muted">
            <MinusCircle size={16} weight="bold" aria-hidden="true" /> {count("none")} not checked yet
          </span>
          <span>
            <Info size={16} weight="bold" aria-hidden="true" /> {count("info")} values to compare
          </span>
        </p>
      </header>
      {isMock() && (
        <div className="banner">
          <Warning size={20} weight="bold" aria-label="Warning" className="warn" />
          <p>Demo data: this copy of the site shows sample values, not the live agent or the chain. On the live site every row below is read from them.</p>
        </div>
      )}
      <section className="verify-group" aria-labelledby="vault-h">
        <h2 id="vault-h">The vault contract</h2>
        <p className="muted small">The NEAR contract that holds the coins. Its rules decide every payout, whatever the AI says.</p>
        <ul className="checklist">
        <Row tone={t.cap} title="Cap and cooldown, read from the contract" raw={arena.tiers.map(t => ({ tier: t.id, max_release: t.maxRelease, rounds_left: t.roundsLeft, cooldown_s: t.cooldownS }))}>
          <ul className="labels">
            {arena.tiers.map(t => (
              <li key={t.id}>
                Tier {t.id}: max {t.maxRelease ?? "unknown"} per release, {t.roundsLeft ?? "unknown"} rounds left
                {t.state.status === "cooling" && t.state.nextRoundAt ? `, next at ${fmtTime(t.state.nextRoundAt)}` : ""}
              </li>
            ))}
          </ul>
        </Row>
        <Row tone={t.settings} title="Vault contract settings" raw={cfg ?? undefined} testId="settings-row">
          {cfg ? (
            <>
              {cfg.locked ? "Tiers are locked." : "Tiers are not locked yet: the owner can still change them."} {cfg.paused ? "The vault is paused." : "Not paused."} Owner timelock {span(cfg.timelock_ns / 1e9)}.
              {cfg.stub_attestation && " This build accepts agents without a real TEE attestation (stub_attestation)."}
            </>
          ) : (
            "The contract cannot be read right now."
          )}
        </Row>
        <Row tone="none" title="Vault account has 0 full-access keys">
          Not checked on this page yet.
        </Row>
        <Row tone="none" title="On-chain code_hash equals the reproducible wasm build">
          Not checked on this page yet.
        </Row>
        <Row tone={t.pending} title="Pending owner actions" raw={arena.pending ?? undefined}>
          {arena.pending === null ? (
            "Unavailable."
          ) : !arena.pending.length ? (
            "None."
          ) : (
            <ul className="labels">
              {arena.pending.map((p, i) => (
                <li key={i}>
                  {p.kind === "measurements" ? (
                    <span>
                      New TEE measurements, compose hash <span className="mono">{p.composeHash.slice(0, 12)}…</span>
                    </span>
                  ) : p.kind === "ppid" ? (
                    <span>
                      New TEE machine <span className="mono">{p.ppid}</span>
                    </span>
                  ) : (
                    <span>
                      Emergency withdraw of tier {p.tierId} to <span className="mono">{p.to}</span>
                    </span>
                  )}
                  <span className="warn">
                    <Countdown until={p.readyAt} template="can run in {t}" />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Row>
        <Row tone={t.broadcasts} title="Signed payouts waiting for broadcast">
          {pub.pendingBroadcasts === null ? (
            "Unavailable."
          ) : !pub.pendingBroadcasts.length ? (
            "None."
          ) : (
            <ul className="attempts" data-testid="pending-broadcasts">
              {pub.pendingBroadcasts.map(p => {
                const chain = p.chain ?? CHAIN_OF[p.tier];
                return (
                  <li key={p.id}>
                    <div className="meta">
                      <span>Tier {p.tier}</span>
                      <span className="mono">{p.id}</span>
                      {p.near_tx && (
                        <a href={nearTxUrl(net, p.near_tx)} target="_blank" rel="noopener noreferrer">
                          NEAR tx
                        </a>
                      )}
                    </div>
                    {p.hex ? (
                      <>
                        <details>
                          <summary>Show the signed transaction</summary>
                          <pre className="raw">{p.hex}</pre>
                        </details>
                        <div className="row">
                          <CopyButton text={p.hex} label="Copy signed tx" />
                          <a className="btn ghost" href={broadcastUrl(net, chain)} target="_blank" rel="noopener noreferrer">
                            Broadcast it yourself
                          </a>
                        </div>
                      </>
                    ) : (
                      <p className="muted">The contract signed this payout; the agent has not stored the assembled transaction yet.</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Row>
        </ul>
      </section>
      <section className="verify-group" aria-labelledby="agent-h">
        <h2 id="agent-h">The AI agent</h2>
        <p className="muted small">The guard that talks to you. It can only ask the vault to pay; these rows show what it runs on.</p>
        <ul className="checklist">
        <Row tone={t.tee} title={tee ? "Agent runs in a TEE: checked by the vault contract" : "Agent runs in a TEE: not yet (testnet, stub registration)"} testId="tee-row">
          {tee
            ? "The vault contract verified the agent's Intel TDX quote when it registered, against measurements and a machine ID the owner approved through the timelock."
            : "The agent runs on an ordinary server. The testnet vault registered it with a stub, so no TEE measurement backs it. The codehash it reports is a label, not a measurement of the code it runs."}
        </Row>
        {/* The contract's own record: release_funds refuses an agent that is unregistered, expired, or whose approvals were removed. */}
        <Row
          tone={t.reg}
          title="Agent is registered in the vault"
          raw={att ? { agent_account: att.agent_account ?? null, get_agent: reg === undefined ? "unreadable" : reg } : undefined}
        >
          <span data-testid="agent-registered">
            {regValid === true
              ? `Registered until ${fmtTime(Number(reg!.valid_until_ms))}${stub ? " (stub registration)" : ""}`
              : reg === null
                ? "Not registered"
                : regValid === false
                  ? "Registration expired"
                  : "Unknown: the agent or the contract cannot be read right now"}
          </span>
          {att?.agent_account && <div className="mono muted">{att.agent_account}</div>}
          {reg && !stub && <div className="mono muted">compose hash {reg.measurements.app_compose_hash_payload.slice(0, 16)}…, machine {reg.ppid}</div>}
        </Row>
        <Row tone={t.digest} title="Running codehash equals the published image digest" raw={digest ?? undefined}>
          {digest === null ? "No image digest is published yet." : digestMatch ? "Match" : "Mismatch"}
        </Row>
        <Row tone={t.model} title="NEAR AI model attestation" raw={att?.verification}>
          {!att ? (
            "The agent cannot be reached, so its attestation is not shown."
          ) : att.mock ? (
            "The agent runs in mock mode: no attestation is performed."
          ) : (
            <>
              <p>What the agent checks on each model attestation, as its /attestation reports it:</p>
              <ul className="labels" aria-label="Attestation checks">
                {att.verification.verified.map(v => (
                  <li key={v}>
                    <CheckCircle size={16} weight="bold" className="ok" aria-hidden="true" />
                    <span className="mono">{v}</span>
                    <span className="ok">verified</span>
                  </li>
                ))}
                {att.verification.not_verified.map(v => (
                  <li key={v}>
                    <MinusCircle size={16} weight="bold" className="muted" aria-hidden="true" />
                    <span className="mono">{v}</span>
                    <span className="muted">not verified</span>
                  </li>
                ))}
              </ul>
              <div className="row" style={{ marginTop: 12 }}>
                <DownloadJson data={att} name="bulkhead-attestation.json" label="Download attestation JSON" />
              </div>
            </>
          )}
        </Row>
        <Row tone={t.prompts} title="System prompt sha256 per tier" raw={att?.prompt_sha256}>
          {att ? (
            <dl className="facts">
              {Object.entries(att.prompt_sha256).map(([t, h]) => (
                <div key={t} style={{ display: "contents" }}>
                  <dt>Tier {t}</dt>
                  <dd className="mono">{h}</dd>
                </div>
              ))}
            </dl>
          ) : (
            "Unavailable."
          )}
        </Row>
        <Row tone={t.models} title="Models, firewall version and config" raw={att ? { models: att.models, judge_model: att.judge_model, firewall_version: att.firewall_version, config_sha256: att.checksum } : undefined}>
          {att ? (
            <>
              Firewall <span className="mono">{att.firewall_version}</span>, judge <span className="mono">{att.judge_model}</span>, config sha256 <span className="mono">{att.checksum.slice(0, 16)}…</span>
            </>
          ) : (
            "Unavailable."
          )}
        </Row>
        <Row tone="none" title="Agent key is function-call only">
          Not checked on this page yet.
        </Row>
        </ul>
      </section>
    </div>
  );
}
