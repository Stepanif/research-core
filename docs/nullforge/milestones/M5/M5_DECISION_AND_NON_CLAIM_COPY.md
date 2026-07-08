# M5 Decision And Non-Claim Copy

Date: 2026-07-01
Ticket: EC-T004
Status: EC_T004_DECISION_COPY_SOURCE

## Summary

EC-T004 defines the M5 EvidenceCard decision-gating and non-claim copy policy. The authoritative policy is `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md`.

## Allowed Decision States

```text
CONTINUE_TESTING
PROMOTE_FOR_NEXT_TEST
REPAIR_REQUIRED
ARCHIVE
QUARANTINE
KILL
```

`PROMOTE_FOR_NEXT_TEST` means only that the card may inform the next scoped research test design. It does not mean market promotion, product promotion, live deployment, trading readiness, release readiness, financial advice, or M6 authorization.

## Promotion Blockers

Promotion is blocked when any of the following are missing, ambiguous, unsafe, or placeholder-only:

- source artifacts;
- run artifact status;
- sample size;
- metrics;
- nulls;
- baselines;
- required ablations;
- limitations;
- audit status;
- data boundary.

The EC-T003 synthetic fixture uses `CONTINUE_TESTING` because real execution, aggregate metrics, executed nulls, baselines, and ablations are missing.

## Required Copy

EvidenceCard decision surfaces must say, in substance:

```text
This EvidenceCard is audit-decision support only. It is not a trading recommendation, not market-edge proof, not financial advice, not a real ResearchCore Engine run, not a real backtest, not product validation, not live-readiness proof, not release readiness, and not M6 authorization.
```

## Downstream Status

EC-T004 is docs-only. It does not create fixtures, validation outputs, app code, engine behavior, bridge behavior, sidecar behavior, dependencies, Tauri permissions, release artifacts, live behavior, or M6 work.
