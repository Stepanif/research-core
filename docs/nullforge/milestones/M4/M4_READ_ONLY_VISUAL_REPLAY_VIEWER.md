# M4 Read-Only Visual Replay Viewer

Date: 2026-06-30
Ticket: WB-T004

## Summary

WB-T004 adds a static read-only Visual Replay proof surface to the existing NullForge desktop app.

The viewer displays hardcoded synthetic M4 render-state fixture data:

- selected frame metadata;
- synthetic OHLCV bar cards;
- entry, exit, stop-loss, take-profit, and ambiguity markers;
- known-at-time and non-claim annotations;
- explicit M4 Visual Replay boundaries.

## Source Fixture References

- `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json`
- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`

## Boundary

The viewer is static and read-only. It does not read fixture files at runtime, import data, add dependencies, add Tauri permissions, add bridge commands, add sidecar behavior, expand workspace/filesystem access, run engine logic, activate AI/model behavior, implement broker/live behavior, or start M5.

Visual Replay remains interpretive example replay only. It is not aggregate evidence, not EvidenceCard, not a real backtest, not market edge, not trading validity proof, and not financial advice.

OHLC-only synthetic bars do not prove exact intrabar first-hit order.
