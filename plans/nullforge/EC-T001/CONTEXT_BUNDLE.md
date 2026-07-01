# EC-T001 Context Bundle

Date: 2026-07-01
Ticket: EC-T001
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Define the repo-local EvidenceCard contract for M5 without implementation code.

## Current Carryforward

- M4 is human accepted as a narrow Visual Replay proof in `reports/nullforge/MB-T006/HUMAN_GATE_DECISION.md`.
- M5 EvidenceCard proof execution is now explicitly authorized for the bounded M5 tickets only.
- M6 remains paused.
- EvidenceCard is an audit-decision support object, not a marketing card, trading recommendation, market-edge claim, financial advice, real backtest, or real ResearchCore Engine output.

## Relevant Source Context

| Source | Relevance |
|---|---|
| `docs/nullforge/CURRENT_STATUS.md` | Records M4 human gate, M5 package-generation authorization, and M5 implementation hold before this execution authorization. |
| `docs/nullforge/SOURCE_INDEX.md` | Lists accepted M2, M3, and M4 proof artifacts and current gate state. |
| `reports/nullforge/MB-T006/HUMAN_GATE_DECISION.md` | Records `ACCEPT_M4_AUDIT_PASS` and M5 package-generation-only carryforward. |
| `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md` | Defines DatasetCapabilityMap status vocabulary and data-support limits. |
| `docs/nullforge/logic/LOGICCARD_CONTRACT.md` | Defines LogicCard lifecycle, controls, and non-claim boundaries. |
| `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md` | Defines Visual Replay as explanatory and subordinate to future EvidenceCard/audit. |
| `docs/nullforge/milestones/M4/M4_HANDOFF.md` | Confirms M4 proof boundaries and M5 hold. |
| `fixtures/nullforge/m2/`, `fixtures/nullforge/m3/`, `fixtures/nullforge/m4/` | Synthetic prior proof artifacts that M5 may reference but must not elevate into real engine evidence. |
| M5 package `MILESTONE/BOUNDARY_CHECKLIST.md` | Defines M5 forbidden scope and M6 pause. |

## Boundaries

- EC-T001 may create only EvidenceCard contract docs and ticket plan/report/audit artifacts.
- EC-T001 must not create fixtures, app code, bridge commands, sidecar behavior, Tauri permissions, dependencies, engine changes, test changes, CI changes, release artifacts, or M6 work.
- References to prior M2/M3/M4 artifacts must remain traceability references, not proof of real execution.

Ready for planner: YES
