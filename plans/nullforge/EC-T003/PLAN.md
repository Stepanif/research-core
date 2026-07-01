# EC-T003 Plan

Date: 2026-07-01
Ticket: EC-T003
Scope: Synthetic EvidenceCard fixture and fixture manifest

## Objective

Create a tiny synthetic EvidenceCard fixture and manifest under `fixtures/nullforge/m5/evidence_cards/`.

## Allowed Changes

- `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json`
- `fixtures/nullforge/m5/evidence_cards/MANIFEST.json`
- `docs/nullforge/milestones/M5/M5_SYNTHETIC_EVIDENCECARD_FIXTURE.md`
- `plans/nullforge/EC-T003/*`
- `reports/nullforge/EC-T003/*`
- `audits/nullforge/EC-T003/*`

## Steps

1. Create a JSON EvidenceCard fixture using EC-T001 required field groups.
2. Reference only M2/M3/M4 synthetic repo-local artifacts or explicit placeholders.
3. Mark the fixture as synthetic and non-authoritative.
4. Create a manifest with fixture provenance and non-claims.
5. Add a milestone summary note.
6. Parse JSON fixtures and run diff/forbidden-path checks.
7. Audit the ticket.

## Stop Conditions

Stop before real engine execution, real data import, ES-derived fixture creation, bridge expansion, sidecar/process work, Tauri permission changes, dependency changes, AI/model activation, broker/live behavior, export/release work, or M6 action.
