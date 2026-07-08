# EvidenceCard Decision Gating

Date: 2026-07-01
Ticket: EC-T004
Milestone: M5 - EvidenceCard Proof
Status: EC_T004_DECISION_GATING_SOURCE

## Purpose

This document defines how EvidenceCard statuses and decision states gate interpretation. It extends the M5 contract and traceability docs.

EvidenceCard decisions are research workflow decisions only. They are not trading recommendations, market-edge claims, financial advice, live-readiness claims, product-readiness claims, release-readiness claims, or M6 authorization.

## Decision States

| Decision state | Meaning | Allowed copy | Blocked copy |
|---|---|---|---|
| `CONTINUE_TESTING` | The card is safe to keep inside bounded research testing but is not promotable. | "Continue scoped research testing." | "Evidence proves edge", "ready to trade", "ready to release". |
| `PROMOTE_FOR_NEXT_TEST` | The card may advance to the next research test design step only. | "Promote for next research test." | "Promote to market", "deploy", "trade live", "release", "advise". |
| `REPAIR_REQUIRED` | Missing or ambiguous evidence must be repaired before further interpretation. | "Repair required before next decision." | Any favorable or promotional evidence wording. |
| `ARCHIVE` | Retain as inactive historical record. | "Archive as inactive evidence-card history." | "Use as active evidence." |
| `QUARANTINE` | Unsafe provenance, data, leakage, or claim risk blocks use. | "Quarantine pending separate human-gated review." | Any active-use wording. |
| `KILL` | Stop pursuing this candidate/card path. | "Kill this candidate path with recorded rationale." | "Continue", "promote", or "repair" without a new gate. |

## Promotion Meaning

`PROMOTE_FOR_NEXT_TEST` means only:

```text
This EvidenceCard is allowed to inform a later scoped research test design.
```

It never means:

- market-edge proof;
- profitability proof;
- financial advice;
- live trading readiness;
- broker/live readiness;
- product validation;
- public release readiness;
- export/share readiness;
- M6 package or implementation authorization.

## Mandatory Promotion Blockers

An EvidenceCard must not use `PROMOTE_FOR_NEXT_TEST` when any item below is missing, unsafe, placeholder-only, or ambiguous:

- source artifacts;
- DatasetCapabilityMap reference;
- LogicCard reference;
- CompiledLogicSpec reference;
- TestPlan reference;
- run artifact status;
- sample size;
- metrics;
- nulls;
- baselines;
- required ablations;
- limitations;
- audit status;
- data boundary;
- human gate requirement.

The block remains active even when the card is otherwise well formed.

## Repair Conditions

Use `REPAIR_REQUIRED` when:

- a required field group is missing;
- a source artifact path is stale, ambiguous, or missing;
- nulls, baselines, ablations, sample size, or metric status are unclear;
- decision rationale does not match the evidence state;
- required non-claim copy is absent;
- the card can plausibly be fixed without forbidden scope.

Repair must stay within the current authorized ticket or stop for a later human gate.

## Archive Conditions

Use `ARCHIVE` when:

- the card is historically useful but no longer active;
- evidence is insufficient and no repair is currently planned;
- a later card supersedes it;
- the card should remain visible as non-active context.

Archived cards must not be displayed as active evidence.

## Quarantine Conditions

Use `QUARANTINE` when:

- ES.zip, ES-derived rows, private/raw data, broker/live data, or unknown provenance appears;
- future-data leakage or intrabar overclaiming is detected;
- AI/model-generated interpretation appears without authorization;
- bridge, sidecar, Tauri permission, dependency, workspace, export/share, or release expansion is required;
- the card claims market edge, financial advice, live readiness, product readiness, release readiness, or M6 readiness.

Quarantined cards require a separate human-gated repair or rejection path.

## Kill Conditions

Use `KILL` when:

- the candidate violates a hard evidence boundary;
- repair would require forbidden scope;
- the card would continue to invite unsafe claims;
- the evidence chain is materially invalid.

Killing a card is not a claim that a strategy fails in markets. It means this repo-local EvidenceCard path should stop.

## Mandatory Non-Claim Copy

Every EvidenceCard decision surface must include copy equivalent to:

```text
This EvidenceCard is audit-decision support only. It is not a trading recommendation, not market-edge proof, not financial advice, not a real ResearchCore Engine run, not a real backtest, not product validation, not live-readiness proof, not release readiness, and not M6 authorization.
```

## M6 Status

M6 remains paused. EC-T004 does not authorize M6 package generation, implementation, export, release, installer, signing, updater, public distribution, or live behavior.
