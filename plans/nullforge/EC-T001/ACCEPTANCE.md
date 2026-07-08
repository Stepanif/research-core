# EC-T001 Acceptance

Date: 2026-07-01
Ticket: EC-T001

## Acceptance Criteria

| Criterion | Status |
|---|---|
| EvidenceCard contract exists under `docs/nullforge/evidence/`. | PASS |
| M5 milestone contract note exists under `docs/nullforge/milestones/M5/`. | PASS |
| Required field groups are listed: identity, candidate, dataset, test, metrics, nulls/baselines, ablations, replay links, limitations, audit/decision. | PASS |
| Required statuses are listed and gated. | PASS |
| Non-advice and non-edge copy is required. | PASS |
| Contract references M2/M3/M4 synthetic artifacts without claiming real engine proof. | PASS |
| No forbidden app, engine, bridge, sidecar, permission, dependency, data, release, or M6 changes are introduced. | PASS |

## Required Checks

- `git diff --check`
- `git diff --name-only`
- Scoped forbidden-path scan of changed files.

Acceptance status: PASS
