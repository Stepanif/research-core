# LF-T003 Context Bundle

Date: 2026-06-30
Ticket: LF-T003
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

LF-T003 creates a small handwritten LogicCard fixture pack with one valid card, one HOLD card, and one REJECT card.

## M3 Mission Slice

Create deterministic, hand-authored, synthetic LogicCard fixtures that exercise the LF-T001 LogicCard contract and LF-T002 compiler validation/no-leakage contract. The fixtures are inputs for later dry-run compiler/spec/TestPlan proof artifacts only.

## M2 Carryforward Boundary

M2 is accepted only as a synthetic OHLCV fixture and DatasetCapabilityMap proof. LF-T003 may reference the accepted M2 synthetic fixture manifest and DatasetCapabilityMap, but it must not import full ES.zip, private data, ES-derived rows, real market data, runtime imports, bridge commands, sidecars, Tauri permissions, dependencies, or ResearchCore Engine internals.

## Relevant Doctrine

- Handwritten fixtures only for LF-T003.
- Generated logic is not evidence and no AI/model/generator activation is authorized.
- Compile pass is legal-to-test only, not evidence or market edge.
- DatasetCapabilityMap gates test eligibility.
- No-leakage timing rules must produce a REJECT example.
- Ambiguous or incomplete policy may produce a HOLD example.

## Active Source Docs

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_RECORD.md`
- `docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_04_Dataset_Studio_ES_Intake_Fixture_Policy_DatasetCapabilityMap_Timeframe_Chart_Rules_v0_4.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/LF-T003/TICKET.md`

## Relevant Existing Repo Files/Folders

- `docs/nullforge/logic/`: LF-T001 and LF-T002 contracts.
- `fixtures/nullforge/m2/`: accepted M2 synthetic fixture manifest reference.
- `fixtures/nullforge/m3/logiccards/`: new LF-T003 fixture pack folder.
- `docs/nullforge/milestones/M3/`: M3 fixture-pack documentation.
- `plans/nullforge/LF-T003/`, `reports/nullforge/LF-T003/`, `audits/nullforge/LF-T003/`: standard role-loop artifacts.

## Current Repo State

LF-T001 and LF-T002 are committed on `task/M3-logic-factory-compiler-proof`. The worktree was clean before LF-T003 work began.

## Constraints

LF-T003 may add handwritten synthetic LogicCard fixture JSON files, one M3 fixture-pack documentation file, and role-loop artifacts only. It must not add compiler implementation, generated fixtures, CompiledLogicSpecs, TestPlans, UI changes, root schemas, package metadata, dependencies, or source/status updates outside the ticket scope.

## Forbidden Actions

No AI/model activation, generator execution, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for each LogicCard fixture
- fixture keyword scan for handwritten/synthetic/non-claim boundaries, expected PASS/HOLD/REJECT, no ES.zip/private data, no generated logic, and M4 hold language

## Human Gate Triggers

Any need for real/private data, ES.zip, ES-derived fixture material, compiler runtime implementation, generated logic, engine strategy behavior, bridge/sidecar/Tauri permission expansion, dependency change, package metadata change, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Draft M1.5 full-corpus candidate volumes were excluded because they remain non-authoritative. Runtime engine/app files, ES.zip/private data, local workspace data, and generated prompt material were excluded because LF-T003 is a handwritten fixture/docs ticket.

## Open Questions

None.

Ready for planner: YES
