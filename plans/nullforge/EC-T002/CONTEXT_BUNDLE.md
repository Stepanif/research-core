# EC-T002 Context Bundle

Date: 2026-07-01
Ticket: EC-T002
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Define how an EvidenceCard traces source artifacts and displays required panels.

## Carryforward

- EC-T001 created `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md`.
- M2 synthetic DatasetCapabilityMap artifacts can support dataset-shape traceability only.
- M3 LogicCard, CompiledLogicSpec, TestPlan, and control fixtures can support candidate/test-intent traceability only.
- M4 Visual Replay artifacts can support explanatory example traceability only.
- Declared run artifacts remain placeholders unless a later audited ticket creates actual run outputs.
- M6 remains paused.

## Context Sources

| Source | Relevance |
|---|---|
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | EvidenceCard field, status, decision, and traceability baseline. |
| `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json` | Synthetic DatasetCapabilityMap reference source. |
| `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json` | Synthetic LogicCard reference source. |
| `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json` | Dry-run CompiledLogicSpec reference source. |
| `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json` | Dry-run TestPlan reference source. |
| `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json` | Required-control fixture reference source. |
| `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json` | Synthetic Visual Replay reference source. |
| `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json` | Synthetic render-state reference source. |
| M5 package `MILESTONE/BOUNDARY_CHECKLIST.md` | Required panels, control visibility, and forbidden scope. |

## Boundaries

- EC-T002 creates docs only.
- Source artifacts remain repo-local canonical references or explicit placeholders.
- EvidenceCard panels must display missing evidence and block promotion language when nulls, ablations, or source artifacts are missing.
- No app, engine, fixture, bridge, sidecar, Tauri permission, dependency, release, real-data, private-data, or M6 work is authorized.

Ready for planner: YES
