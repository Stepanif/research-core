# EC-T005 Plan

Date: 2026-07-01
Ticket: EC-T005
Scope: EvidenceCard validation dry-run and interpretation checklist

## Objective

Create docs that dry-run validate the synthetic EvidenceCard against M5 rules and provide an interpretation checklist for future first-user review.

## Allowed Changes

- `docs/nullforge/evidence/EVIDENCECARD_VALIDATION_DRY_RUN.md`
- `docs/nullforge/evidence/EVIDENCECARD_INTERPRETATION_CHECKLIST.md`
- `docs/nullforge/milestones/M5/M5_VALIDATION_DRY_RUN.md`
- `plans/nullforge/EC-T005/*`
- `reports/nullforge/EC-T005/*`
- `audits/nullforge/EC-T005/*`

## Steps

1. Define dry-run validation checks for required fields, traceability, controls, limitations, decision gating, and non-claim copy.
2. Apply the checklist to the EC-T003 synthetic fixture at a documentation level.
3. Define a first-user interpretation checklist that separates Visual Replay explanation from aggregate evidence/audit status.
4. State that no actual user validation occurred.
5. Run diff and forbidden-path checks.
6. Audit that the dry-run remains synthetic and does not claim product/user validation.

## Stop Conditions

Stop before app changes, engine execution, real data, fixtures beyond allowed docs, bridge/sidecar work, Tauri permission changes, dependency changes, release/export behavior, product/user validation claims, or M6 work.
