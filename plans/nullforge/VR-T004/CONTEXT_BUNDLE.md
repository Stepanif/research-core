# VR-T004 Context Bundle

Date: 2026-06-30
Ticket: VR-T004

## Active Source State

Repo branch: `task/M4-visual-replay-proof`.

Accepted predecessor gates:

- M3 human gate recorded in `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`.
- M4 execution explicitly authorized by the human prompt after package review PASS.
- VR-T001, VR-T002, VR-T003, and WB-T004 are complete with audit PASS and committed on this branch.

## Ticket Goal

Document the ambiguity boundary for OHLC-only bars and how overlays must display unknown or assumed first-hit sequencing without false precision.

## Source Inputs Read

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/DECISION_LEDGER.md`
- `docs/nullforge/milestones/M3/M3_HANDOFF.md`
- `docs/nullforge/milestones/M3/M3_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`
- `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md`
- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json`
- M4 package `MILESTONE_BRIEF.md`
- M4 package `BOUNDARIES_AND_NON_CLAIMS.md`
- M4 package `TICKET_QUEUE.md`

## Allowed Paths

- `docs/nullforge/visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md`
- `docs/nullforge/milestones/M4/M4_LIMITATIONS_AND_NON_CLAIMS.md`
- `plans/nullforge/VR-T004/`
- `reports/nullforge/VR-T004/`
- `audits/nullforge/VR-T004/`

## Forbidden Scope

No dependency addition, package-manager or lockfile change, app code change, Tauri permission/plugin expansion, bridge command expansion, sidecar/process behavior, filesystem/workspace access expansion, raw/private dataset access, ES.zip import, ES-derived fixture import, generated private data, engine source/package/schema/test/CI/release mutation, AI/model activation, generated strategy promotion, broker/live behavior, financial-advice behavior, installer/signing/updater/public release/public claim work, M5 EvidenceCard work, push, merge, tag, or release.

## Evidence Limits

VR-T004 may prove only that M4 documents ambiguity/non-claim policy. It does not prove first-hit truth, real execution, aggregate evidence, EvidenceCard, real backtest validity, market edge, trading validity, or financial advice safety.

## Downstream Gates

MB-T006 must close M4 with M5 paused until a later human gate.

Ready for planner: YES

Blocking context gaps: None.
