# VR-T002 Context Bundle

Date: 2026-06-30
Ticket: VR-T002

## Active State

M4 is executing on `task/M4-visual-replay-proof` after VR-T001 PASS. M3 is human accepted. M5 remains paused.

## Ticket Goal

Create synthetic-only replay fixtures using tiny OHLCV bars plus entry/exit/SL/TP overlay metadata and a manifest that proves no ES/private data lineage.

## Allowed Paths

- `fixtures/nullforge/m4/replay/`
- `docs/nullforge/milestones/M4/M4_SYNTHETIC_REPLAY_FIXTURE.md`
- `plans/nullforge/VR-T002/`
- `reports/nullforge/VR-T002/`
- `audits/nullforge/VR-T002/`

## Required Sources

- M2 synthetic DatasetCapabilityMap.
- M3 valid synthetic LogicCard.
- M3 dry-run TestPlan fixture.
- VR-T001 Visual Replay contract.

## Forbidden Scope

No app code, dependency/package change, Tauri permissions, bridge commands, sidecar/process work, workspace filesystem access, engine source changes, schemas/tests/CI, AI/model activation, broker/live behavior, release work, M5 work, ES.zip import, ES-derived rows, or private data.

## Evidence Limits

Fixtures are synthetic examples only. They are not aggregate evidence, not EvidenceCard, not real backtest proof, not trading edge, and not financial advice.

Ready for planner: YES
Blocking context gaps: None
