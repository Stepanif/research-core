# VR-T001 Context Bundle

Date: 2026-06-30
Ticket: VR-T001

## Active State

Repo branch: `task/M4-visual-replay-proof`

Base source: `task/M3-logic-factory-compiler-proof` at `6fe846b`.

M3 is human accepted as a narrow Logic Factory compiler proof. M4 execution is explicitly authorized for a narrow Visual Replay proof. M5 remains paused.

## Ticket Goal

Create the repo-local Visual Replay object/event contract and proof boundary.

## Allowed Paths

- `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md`
- `docs/nullforge/milestones/M4/M4_VISUAL_REPLAY_CONTRACT.md`
- `plans/nullforge/VR-T001/`
- `reports/nullforge/VR-T001/`
- `audits/nullforge/VR-T001/`

## Forbidden Scope

No fixtures, app code, dependencies, package metadata, Tauri permissions, bridge commands, sidecar/process work, filesystem/workspace access, engine source changes, tests/schemas/CI changes, AI/model activation, ES.zip/private data, broker/live behavior, release work, M5 work, push, merge, or tag.

## Evidence Limits

Visual Replay is explanatory and not aggregate evidence. VR-T001 is a contract-only ticket and does not create replay data, runtime renderer behavior, Visual Replay proof output, or EvidenceCard.

## Downstream Gates

Later M4 tickets may add synthetic fixtures, render-state fixtures, ambiguity policy, and a static read-only viewer. M5 remains paused until a later human gate.

Ready for planner: YES
Blocking context gaps: None
