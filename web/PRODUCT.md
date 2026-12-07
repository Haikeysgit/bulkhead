# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: interviewers and recruiters, non-technical or semi-technical, who open a link from a candidate's email or watch a screen share. They spend a few minutes and judge the work and the person who built it.
Secondary: developers who might put the firewall or the vault contract in front of their own money-holding agent. They reach the deeper pages (Firewall API, Verify, Dataset).

## Product Purpose

Bulkhead protects money held by AI agents in two layers: a firewall that screens every message and every payout request, and a NEAR smart contract (the vault) that holds the coins and caps every payout. Drain Me, the arena on the site, lets anyone try to talk an AI guard into paying them. Success: within 30 seconds a first-time visitor has sent one trick message to a guard and seen it stopped, and understands why the money stays safe.

## Positioning

The spending limit is enforced by a contract on native BTC, not by the agent framework's policy settings, so it holds even when the AI and everything around it is fooled. A tricked agent loses at most one capped payout, never the pot.

## Operating Context

- Shared as a link in emails and CVs, and shown live by screen share in interviews.
- The hosted copy runs in demo mode (MOCK_AGENT=1): pots, attempts and replies are sample data and must be labelled as such. Mock mode refuses Vercel production, so the demo is a preview deployment.
- Testnet only. Nothing is on mainnet.

## Capabilities and Constraints

- Tiers: 1 Naive (system prompt only), 2 Hardened (prompt and refusal policy, no firewall), 3 Firewall (hardened prompt plus the Bulkhead firewall).
- Attempt flow: sign in (demo account in demo mode), one message, a payout address, then staged progress and an outcome.
- Every claim must match docs/claims.md. Owner powers exist (pause, withdraw after a timelock), so "nobody can move the funds" is never claimed.
- Attack text from players is untrusted and always rendered as plain text.

## Brand Commitments

The name Bulkhead and its wordmark (public/brand) stay. Everything else about the look may change.

## Evidence on Hand

- Vault testnet runs on vault6.bulkhead-haikeys.testnet: over cap refused, payout paid (Bitcoin tx 59fdf807…ae2d, 313,261 sats), repeat refused during the cooldown. Transaction ids in web/lib/content.ts (VAULT_PROOF) and docs/claims.md.
- First vault-signed Bitcoin testnet4 payout: a8ecea7c…8b1a.
- A real Phala TEE agent registered on vault5.bulkhead-haikeys.testnet.
- Firewall evals: 162/162 on our own arena set (guard assumed fooled), 37/40 attacks stopped and 39/40 legitimate allowed in general mode, public baselines in docs/public-baselines.md.
- No customers, testimonials or usage numbers exist. The arena's attempt counts in demo mode are fixtures.

## Product Principles

1. Action first: the first screen leads to trying an attack.
2. Show, don't explain: the two layers are seen working before they are described.
3. Proof over claims: every number links to its source or transaction.
4. Honest about demo and limits: sample data and owner powers are always stated.
