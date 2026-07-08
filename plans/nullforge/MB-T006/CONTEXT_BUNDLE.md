# MB-T006 Context Bundle

Date: 2026-06-30
Ticket: MB-T006

## Active Source State

Repo branch: `task/M4-visual-replay-proof`.

Accepted predecessor gates:

- M3 human gate recorded in `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`.
- M4 execution explicitly authorized by the human prompt after package review PASS.
- VR-T001, VR-T002, VR-T003, WB-T004, and VR-T004 are complete with audit PASS and committed on this branch.

## Ticket Goal

Close M4 with evidence matrix, source-of-truth updates, fresh audit, and explicit M5 hold.

## Source Inputs Read

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/DECISION_LEDGER.md`
- `docs/nullforge/milestones/M3/M3_HANDOFF.md`
- `docs/nullforge/milestones/M3/M3_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md`
- M4 package `MILESTONE_BRIEF.md`
- M4 package `BOUNDARIES_AND_NON_CLAIMS.md`
- M4 package `TICKET_QUEUE.md`

## Allowed Paths

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/milestones/M4/`
- `plans/nullforge/MB-T006/`
- `reports/nullforge/MB-T006/`
- `audits/nullforge/MB-T006/`

## Forbidden Scope

No dependency addition, package-manager or lockfile change, app code change, Tauri permission/plugin expansion, bridge command expansion, sidecar/process behavior, filesystem/workspace access expansion, raw/private dataset access, ES.zip import, ES-derived fixture import, generated private data, engine source/package/schema/test/CI/release mutation, AI/model activation, generated strategy promotion, broker/live behavior, financial-advice behavior, installer/signing/updater/public release/public claim work, M5 EvidenceCard work or implementation, push, merge, tag, or release.

## Evidence Limits

MB-T006 may close M4 only as a narrow synthetic Visual Replay proof. It may return `M4_AUDIT_PASS_HUMAN_GATE_PENDING` or a HOLD/REJECT. It may recommend M5 package generation after human gate but must not execute M5 package generation or implementation.

## Downstream Gates

Human gate must accept or reject M4 audit PASS. M5 remains paused until a later explicit human authorization.

Ready for planner: YES

Blocking context gaps: None.
