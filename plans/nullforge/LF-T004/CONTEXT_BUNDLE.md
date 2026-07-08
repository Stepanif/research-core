# LF-T004 Context Bundle

Date: 2026-06-30
Ticket: LF-T004
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

LF-T004 creates deterministic dry-run artifacts for the valid LF-T003 LogicCard: one CompiledLogicSpec fixture and one TestPlan bridge fixture. These are not engine runs.

## M3 Mission Slice

Create inspectable, hand-authored dry-run fixtures that demonstrate how the valid LogicCard can be represented as a compiled spec and a TestPlan bridge object without executing ResearchCore Engine logic, adding bridge commands, or claiming evidence.

## M2 Carryforward Boundary

M2 is accepted only as a synthetic OHLCV fixture and DatasetCapabilityMap proof. LF-T004 may reference the accepted M2 synthetic fixture manifest and DatasetCapabilityMap, but it must not import full ES.zip, private data, ES-derived rows, real market data, runtime imports, bridge commands, sidecars, Tauri permissions, dependencies, or ResearchCore Engine internals.

## Relevant Doctrine

- CompiledLogicSpec is legal-to-test only, not evidence.
- TestPlan bridge fixtures in M3 are dry-run planning objects only.
- DatasetCapabilityMap gates test eligibility.
- Nulls and ablations must be carried forward.
- ResearchCore Engine may be called only through later human-approved scoped bridge work; LF-T004 authorizes no run.
- No arbitrary shell execution or bridge expansion.

## Active Source Docs

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/architecture/ENGINE_BRIDGE_CONTRACT.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/LF-T004/TICKET.md`

## Relevant Existing Repo Files/Folders

- `fixtures/nullforge/m3/logiccards/`: LF-T003 LogicCard fixtures.
- `fixtures/nullforge/m3/compiled/`: new LF-T004 dry-run CompiledLogicSpec fixture folder.
- `fixtures/nullforge/m3/testplans/`: new LF-T004 dry-run TestPlan fixture folder.
- `docs/nullforge/milestones/M3/`: M3 dry-run proof documentation.
- `plans/nullforge/LF-T004/`, `reports/nullforge/LF-T004/`, `audits/nullforge/LF-T004/`: standard role-loop artifacts.

## Current Repo State

LF-T001, LF-T002, and LF-T003 are committed on `task/M3-logic-factory-compiler-proof`. The worktree was clean before LF-T004 work began.

## Constraints

LF-T004 may add dry-run JSON fixtures, one M3 documentation file, and role-loop artifacts only. It must not add compiler implementation, engine run output, bridge commands, app/Tauri changes, root schemas, package metadata, dependencies, or source/status updates outside the ticket scope.

## Forbidden Actions

No AI/model activation, generator execution, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for CompiledLogicSpec and TestPlan fixtures
- fixture keyword scan for CompiledLogicSpec, TestPlan, dry-run, no engine run, no bridge expansion, no evidence, no ES.zip/private data, and M4 hold language

## Human Gate Triggers

Any need for real/private data, ES.zip, ES-derived fixture material, compiler runtime implementation, engine strategy behavior, actual bridge command execution, bridge/sidecar/Tauri permission expansion, dependency change, package metadata change, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Runtime engine/app files, ES.zip/private data, local workspace data, bridge implementation files, and draft M1.5 candidate volumes were excluded because LF-T004 is a dry-run fixture/docs ticket.

## Open Questions

None.

Ready for planner: YES
