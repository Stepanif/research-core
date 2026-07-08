# EC-T002 Plan

Date: 2026-07-01
Ticket: EC-T002
Scope: Evidence traceability, required panels, and source-artifact boundary

## Objective

Create documentation that defines EvidenceCard traceability and required panels while preventing card/UI state from replacing run evidence.

## Allowed Changes

- `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md`
- `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md`
- `plans/nullforge/EC-T002/*`
- `reports/nullforge/EC-T002/*`
- `audits/nullforge/EC-T002/*`

## Steps

1. Define the required traceability questions an EvidenceCard must answer.
2. Define required panels for sample size, metrics, null/baseline status, ablation status, limitations, failures, source artifacts, replay links, and audit decision.
3. Define source-artifact authority classes and placeholder handling.
4. State that missing nulls, ablations, or source artifacts block promotion language.
5. Record report and audit artifacts.
6. Run diff hygiene and forbidden-path checks.

## Stop Conditions

Stop before creating fixtures, app changes, engine execution, bridge/sidecar changes, Tauri permission changes, dependencies, real/private data, export/release behavior, or M6 work.
