# EC-T004 Plan

Date: 2026-07-01
Ticket: EC-T004
Scope: Decision gating, statuses, and non-claim copy policy

## Objective

Define EvidenceCard decision gates and mandatory non-claim copy.

## Allowed Changes

- `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md`
- `docs/nullforge/milestones/M5/M5_DECISION_AND_NON_CLAIM_COPY.md`
- `plans/nullforge/EC-T004/*`
- `reports/nullforge/EC-T004/*`
- `audits/nullforge/EC-T004/*`

## Steps

1. Define decision states and their allowed uses.
2. Define promotion as next-research-test only.
3. Define blockers for missing nulls, baselines, ablations, source artifacts, sample size, audit status, and data boundary.
4. Define repair/archive/quarantine/kill conditions.
5. Add mandatory non-claim copy.
6. Run diff and forbidden-path checks.
7. Audit wording for no trading recommendation, edge proof, live readiness, or financial advice implication.

## Stop Conditions

Stop before changing fixtures, app code, engine code, bridge/sidecar behavior, Tauri permissions, dependencies, real/private data, release/export/share behavior, or M6 work.
