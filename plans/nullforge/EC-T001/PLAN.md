# EC-T001 Plan

Date: 2026-07-01
Ticket: EC-T001
Scope: EvidenceCard object contract and required field model

## Objective

Create the repo-local M5 EvidenceCard contract as documentation only.

## Allowed Changes

- `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md`
- `docs/nullforge/milestones/M5/M5_EVIDENCECARD_CONTRACT.md`
- `plans/nullforge/EC-T001/*`
- `reports/nullforge/EC-T001/*`
- `audits/nullforge/EC-T001/*`

## Steps

1. Define EvidenceCard purpose, object boundary, required field groups, statuses, decision states, and non-claims.
2. Tie the contract to M2 DatasetCapabilityMap, M3 LogicCard/CompiledLogicSpec/TestPlan, and M4 Visual Replay artifacts as traceability references only.
3. Add a milestone mirror document for M5 source navigation.
4. Record implementation, changed-file, test, and auditor prompt artifacts.
5. Run diff hygiene and scoped forbidden-path checks.
6. Audit the ticket against EC-T001 requirements.

## Stop Conditions

Stop before any engine execution, real data import, ES-derived fixture, bridge expansion, sidecar/process work, Tauri permission/capability expansion, dependency/package-manager change, AI/model activation, broker/live behavior, export/share/release work, or M6 action.
