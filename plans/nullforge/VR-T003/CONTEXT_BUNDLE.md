# VR-T003 Context Bundle

Date: 2026-06-30
Ticket: VR-T003

## Active Source State

Repo branch: `task/M4-visual-replay-proof`.

Accepted predecessor gates:

- M3 human gate recorded in `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`.
- M4 execution explicitly authorized by the human prompt after package review PASS.
- VR-T001 and VR-T002 are complete with audit PASS and committed on this branch.

## Ticket Goal

Define a deterministic render-state object that a static UI can display without reading files or running an engine.

## Source Inputs Read

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/DECISION_LEDGER.md`
- `docs/nullforge/milestones/M3/M3_HANDOFF.md`
- `docs/nullforge/milestones/M3/M3_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`
- `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md`
- `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- M4 package `MILESTONE_BRIEF.md`
- M4 package `BOUNDARIES_AND_NON_CLAIMS.md`
- M4 package `TICKET_QUEUE.md`

## Allowed Paths

- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/render_states/`
- `docs/nullforge/milestones/M4/M4_REPLAY_RENDER_STATE_DRY_RUN.md`
- `plans/nullforge/VR-T003/`
- `reports/nullforge/VR-T003/`
- `audits/nullforge/VR-T003/`

## Forbidden Scope

No dependency addition, package-manager or lockfile change, chart library, runtime renderer implementation, app code change, engine source change, schemas/tests/CI change, bridge command, sidecar/process behavior, Tauri permission expansion, file/workspace access expansion, AI/model activation, broker/live behavior, release work, M5 work, ES.zip import, ES-derived fixture, private data, push, merge, tag, or release.

## Evidence Limits

The render-state fixture may prove only that a deterministic, synthetic, read-only display data object can be represented in repo-local JSON. It does not prove aggregate evidence, EvidenceCard, strategy validity, market edge, real ResearchCore Engine execution, a real backtest, real data import, or exact intrabar truth from OHLC-only bars.

## Downstream Gates

WB-T004 may display static Visual Replay fixture data read-only, but no runtime file reads or renderer claims are authorized. M5 remains paused after M4 until a later human gate.

Ready for planner: YES

Blocking context gaps: None.
