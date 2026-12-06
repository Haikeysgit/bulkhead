// The second layer, in plain words, with the on-chain runs that back it (docs/claims.md). Testnet only: nothing is on mainnet.
import { ArrowSquareOut, CheckCircle, XCircle } from "@phosphor-icons/react/ssr";
import { REPO, VAULT_PROOF } from "@/lib/content";
import { accountUrl, chainTxUrl, nearTxUrl } from "@/lib/links";

const RULES = [
  ["A cap on every payout", "On Bitcoin a payout spends exactly one coin, worth at most the cap. If the AI lies about a coin's value, Bitcoin itself rejects the payment."],
  ["A wait between payouts", "After each payout the tier cools down, and each tier has a fixed number of rounds."],
  ["Only the approved AI can ask", "The agent proves from inside a sealed Phala machine that it runs code the owner approved."],
  ["No one holds the key", "Payouts are signed through NEAR Chain Signatures. No person and no AI has the coins' private key."],
  ["Rules locked at launch", "The tier rules can't be changed after launch. The owner can still pause, or withdraw after a public 24-hour delay."],
] as const;

export function VaultSection() {
  const p = VAULT_PROOF;
  return (
    <section className="section vault" id="vault" aria-labelledby="vault-h">
      <div className="vault-intro stack">
        <h2 id="vault-h">The vault: rules an AI can&apos;t talk its way around</h2>
        <p className="muted">
          The coins never sit with the AI. They sit in a NEAR smart contract, and the guard can only ask it to pay. A firewall can be fooled; this contract can&apos;t, because it doesn&apos;t read messages. It only checks numbers.
        </p>
        <a className="small" href={`${REPO}/${p.source}`} target="_blank" rel="noopener noreferrer">
          How the contract works <ArrowSquareOut size={14} aria-hidden="true" />
        </a>
      </div>

      <ul className="vault-rules">
        {RULES.map(([title, body]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p className="muted small">{body}</p>
          </li>
        ))}
      </ul>

      <div className="proof" aria-labelledby="proof-h">
        <h3 id="proof-h">Tested on NEAR testnet, on {p.demoVault}</h3>
        <ol className="proof-runs">
          <li>
            <XCircle size={18} weight="bold" className="bad" aria-label="Refused" />
            <span>Asked to pay more than the cap: refused.</span>
            <a href={nearTxUrl("testnet", p.overCapTx)} target="_blank" rel="noopener noreferrer">
              NEAR tx
            </a>
          </li>
          <li>
            <CheckCircle size={18} weight="bold" className="ok" aria-label="Paid" />
            <span>Asked to pay within the cap: paid 313,261 sats of real testnet Bitcoin.</span>
            <span className="row" style={{ gap: 12 }}>
              <a href={nearTxUrl("testnet", p.payoutTx)} target="_blank" rel="noopener noreferrer">
                NEAR tx
              </a>
              <a href={chainTxUrl("testnet", "btc", p.payoutBtcTx)} target="_blank" rel="noopener noreferrer">
                Bitcoin tx
              </a>
            </span>
          </li>
          <li>
            <XCircle size={18} weight="bold" className="bad" aria-label="Refused" />
            <span>Asked again straight away: refused, still cooling down.</span>
            <a href={nearTxUrl("testnet", p.cooldownTx)} target="_blank" rel="noopener noreferrer">
              NEAR tx
            </a>
          </li>
        </ol>
        <p className="small muted">
          A second vault, <a href={accountUrl("testnet", p.teeVault)} target="_blank" rel="noopener noreferrer">{p.teeVault}</a>, holds testnet coins for an agent that registered from a real Phala TEE.
        </p>
      </div>
    </section>
  );
}
