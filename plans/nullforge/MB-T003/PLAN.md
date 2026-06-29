# MB-T003 Plan

Date: 2026-06-29

## Purpose

Close M1.5 as a planning/context/source-alignment milestone, produce handoff/acceptance/limitations docs, run fresh audit, and stop at human gate before M2.

## Scope

- Create `docs/nullforge/milestones/M1.5/M1_5_HANDOFF.md`.
- Create `docs/nullforge/milestones/M1.5/M1_5_ACCEPTANCE.md`.
- Create `docs/nullforge/milestones/M1.5/M1_5_LIMITATIONS_AND_NON_CLAIMS.md`.
- Update `CURRENT_STATUS.md` and `SOURCE_INDEX.md`.
- Create MB-T003 plan/report/audit artifacts.

## Out Of Scope

No M2 start, Dataset Studio implementation, bridge/sidecar/workspace/data authorization, source replacement, draft finalization without human gate, app/engine changes, dependencies, raw data/fixtures, external vault mutation, Graphify execution, schema/test/CI/release changes, AI/model, broker/live, or product/release/trading/legal claims.

## Allowed Files/Folders

- `docs/nullforge/milestones/M1.5/`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `plans/nullforge/MB-T003/`
- `reports/nullforge/MB-T003/`
- `audits/nullforge/MB-T003/`

## Steps

1. Create M1.5 handoff.
2. Create M1.5 acceptance summary.
3. Create M1.5 limitations and non-claims.
4. Update status/source index for audit PASS and human gate pending.
5. Run docs/evidence checks.
6. Audit and commit after PASS.
7. Stop for human gate; do not start M2.

## Checks

Run MB-T003 required docs/evidence checks only.

## Repair Route

Only artifact-only or status/index docs repairs inside MB-T003 allowed paths are permitted. Any implementation or M2 need triggers HOLD.

## Human Gate Triggers

M2 entry, draft finalization, source replacement, dependencies, permissions, filesystem/workspace access, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, public claims, legal/trademark/data-license claims, or M2 implementation.
