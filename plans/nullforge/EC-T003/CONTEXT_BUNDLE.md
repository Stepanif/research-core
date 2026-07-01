# EC-T003 Context Bundle

Date: 2026-07-01
Ticket: EC-T003
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Create a tiny synthetic EvidenceCard fixture and manifest that reference only synthetic prior M2/M3/M4 artifacts or explicit placeholders.

## Carryforward

- EC-T001 defined the EvidenceCard contract.
- EC-T002 defined traceability, required panels, and source-artifact boundaries.
- M5 fixture work must remain synthetic, non-authoritative, and non-executable.
- M6 remains paused.

## Source Inputs

| Source | Fixture use |
|---|---|
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | Required field groups and statuses. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | Required panels and promotion blockers. |
| `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md` | Authority classes and placeholder handling. |
| `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json` | Synthetic dataset/capability map reference. |
| `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json` | Synthetic candidate reference. |
| `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json` | Dry-run compiled spec reference. |
| `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json` | Dry-run test plan reference. |
| `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json` | Declared null/ablation reference. |
| `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json` | Explanatory replay reference. |
| `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json` | Explanatory render-state reference. |

## Boundaries

- No ES.zip, private/raw data, ES-derived fixtures, broker/live data, or real engine output may appear.
- Run artifacts must be placeholders.
- Metrics and sample size must be synthetic/non-authoritative.
- The fixture must not claim market edge, real aggregate evidence, financial advice, product readiness, release readiness, or M6 readiness.

Ready for planner: YES
