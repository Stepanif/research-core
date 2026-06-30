# WB-T004 Context Bundle

Date: 2026-06-30
Ticket: WB-T004

## Active Source State

Repo branch: `task/M4-visual-replay-proof`.

Accepted predecessor gates:

- M3 human gate recorded in `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`.
- M4 execution explicitly authorized by the human prompt after package review PASS.
- VR-T001, VR-T002, and VR-T003 are complete with audit PASS and committed on this branch.

## Ticket Goal

Add a static read-only Visual Replay proof surface to the existing desktop app using synthetic render-state data only.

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

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M4/M4_READ_ONLY_VISUAL_REPLAY_VIEWER.md`
- `plans/nullforge/WB-T004/`
- `reports/nullforge/WB-T004/`
- `audits/nullforge/WB-T004/`

## Forbidden Scope

No dependency addition, package-manager or lockfile change, Tauri capability/permission/plugin expansion, bridge command expansion, sidecar/process behavior, runtime file read, workspace access expansion, runtime data import, raw/private dataset access, ES.zip import, ES-derived fixture import, generated private data, engine source/package/schema/test/CI/release mutation, AI/model activation, generated strategy promotion, broker/live behavior, financial-advice behavior, installer/signing/updater/public release/public claim work, M5 EvidenceCard work, push, merge, tag, or release.

## Evidence Limits

WB-T004 may prove only that the existing desktop app can statically display audited synthetic Visual Replay fixture data. It does not prove runtime file loading, charting production readiness, aggregate evidence, EvidenceCard, real ResearchCore Engine execution, real backtest validity, market edge, trading validity, financial advice safety, or M5 readiness.

## Downstream Gates

VR-T004 still must record the known-at-time and ambiguity policy. MB-T006 must close M4 with M5 paused until a later human gate.

Ready for planner: YES

Blocking context gaps: None.
