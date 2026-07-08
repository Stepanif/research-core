# LF-T002 Context Bundle

Date: 2026-06-30
Ticket: LF-T002
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

LF-T002 defines the compiler validation and no-leakage contract for the M3 Logic Factory compiler proof.

## M3 Mission Slice

Create the docs-only compiler validation contract. The contract must define validation checks, PASS/HOLD/REJECT semantics, no-leakage timing rules, DatasetCapabilityMap dependency rules, and failure codes for later handwritten fixtures and dry-run artifacts.

## M2 Carryforward Boundary

M2 is human accepted only as a synthetic fixture and DatasetCapabilityMap proof. LF-T002 may reference that boundary and the M2 synthetic DatasetCapabilityMap, but it must not import real data, full ES.zip material, ES-derived fixtures, private data, runtime dataset imports, bridge commands, Tauri permissions, sidecars, dependencies, or ResearchCore Engine internals.

## Relevant Doctrine

- Compiler before generator.
- Generated logic is not evidence.
- Compile pass is legal-to-test only, not market edge or evidence.
- DatasetCapabilityMap gates test eligibility.
- No-leakage timing must reject future-looking inputs.
- Nulls and ablations are required controls before TestPlan readiness.
- Role-loop artifacts and fresh audit are required before continuation.

## Active Source Docs

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_DRY_RUN.md`
- `docs/nullforge/milestones/M2/M2_ACCEPTANCE.md`
- `docs/nullforge/milestones/M2/M2_HANDOFF.md`
- `docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_02_Planner_Implementor_Auditor_Loop_QA_Gates_Human_Gates_Codex_Execution_System_v0_4.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_04_Dataset_Studio_ES_Intake_Fixture_Policy_DatasetCapabilityMap_Timeframe_Chart_Rules_v0_4.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/LF-T002/TICKET.md`

## Relevant Existing Repo Files/Folders

- `docs/nullforge/logic/`: Logic Factory contract docs.
- `docs/nullforge/milestones/M2/`: accepted DatasetCapabilityMap and synthetic fixture boundaries.
- `plans/nullforge/LF-T002/`, `reports/nullforge/LF-T002/`, `audits/nullforge/LF-T002/`: standard role-loop artifacts.

## Current Repo State

LF-T001 is committed on `task/M3-logic-factory-compiler-proof` as the LogicCard contract. The worktree was clean before LF-T002 work began.

## Constraints

LF-T002 is docs/contract only. It may add the compiler validation contract and role-loop artifacts. It must not create compiler implementation code, fixtures, CompiledLogicSpec outputs, TestPlans, UI changes, schema migrations, package metadata changes, dependency changes, or status/source updates beyond the ticket scope.

## Forbidden Actions

No AI/model activation, generator execution, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- contract keyword scan for compiler validation, PASS/HOLD/REJECT, no-leakage, known-at timing, DatasetCapabilityMap, failure codes, generated logic non-claim, compile-pass non-claim, ES.zip/private-data exclusion, and M4 hold language

## Human Gate Triggers

Any need for real/private data, ES.zip, ES-derived fixtures, compiler runtime implementation, engine strategy behavior, bridge/sidecar/Tauri permission expansion, dependency change, package metadata change, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Draft M1.5 full-corpus candidate volumes were excluded because they remain non-authoritative. Runtime engine/app files, ES.zip/private data, and local workspace data were excluded because LF-T002 is a docs-only compiler contract ticket.

## Open Questions

None.

Ready for planner: YES
