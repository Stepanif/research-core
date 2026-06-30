# M4 Replay Render-State Dry Run

Date: 2026-06-30
Ticket: VR-T003

## Summary

VR-T003 adds a deterministic render-state contract and synthetic dry-run render-state fixture for the M4 Visual Replay proof.

Created files:

- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json`
- `fixtures/nullforge/m4/render_states/MANIFEST.json`

## Dry-Run Lineage

The render-state fixture is derived from `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`, which itself references the accepted M2 synthetic DatasetCapabilityMap and M3 synthetic LogicCard/TestPlan dry-run artifacts.

## Boundary

The render-state fixture is deterministic data only. It does not implement a chart library, runtime renderer, engine execution, bridge command, sidecar behavior, file read, workspace access, Tauri permission expansion, dependency change, app build change, or M5 work.

It is not aggregate evidence, not EvidenceCard, not a real backtest, not market edge, not trading validity proof, and not financial advice.

OHLC-only synthetic bars do not prove exact intrabar first-hit order. The render-state fixture carries that ambiguity as an annotation and boundary value.
