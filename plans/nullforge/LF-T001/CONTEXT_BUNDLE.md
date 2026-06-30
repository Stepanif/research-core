# LF-T001 Context Bundle

Date: 2026-06-30
Ticket: LF-T001
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

LF-T001 defines the repo-local LogicCard lifecycle and object contract for the first M3 Logic Factory compiler proof.

## M3 Mission Slice

Create the LogicCard contract source only. The contract must define lifecycle states, required fields, status labels, and non-claims used by later M3 compiler and fixture tickets.

## M2 Carryforward Boundary

M2 is human accepted only as a narrow Dataset Studio synthetic fixture and DatasetCapabilityMap proof. M3 may build on the M2 contract and synthetic fixture boundaries, but LF-T001 must not import real data, full ES.zip material, ES-derived fixtures, private data, runtime dataset imports, Tauri permissions, bridge commands, sidecars, dependencies, or ResearchCore Engine internals.

## Relevant Doctrine

- Generated logic is not evidence.
- LogicCards are not runnable.
- Compile pass is legal-to-test only, not market edge.
- DatasetCapabilityMap gates test eligibility.
- Nulls and ablations are first-class controls.
- Role-loop artifacts and fresh audit are required before continuation.

## Active Source Docs

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- `docs/nullforge/milestones/M2/M2_ACCEPTANCE.md`
- `docs/nullforge/milestones/M2/M2_HANDOFF.md`
- `docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_02_Planner_Implementor_Auditor_Loop_QA_Gates_Human_Gates_Codex_Execution_System_v0_4.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_04_Dataset_Studio_ES_Intake_Fixture_Policy_DatasetCapabilityMap_Timeframe_Chart_Rules_v0_4.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/LF-T001/TICKET.md`

## Relevant Existing Repo Files/Folders

- `docs/nullforge/milestones/M2/`: accepted M2 source and boundary docs.
- `docs/nullforge/logic/`: new scoped Logic Factory contract folder for LF-T001.
- `plans/nullforge/LF-T001/`, `reports/nullforge/LF-T001/`, `audits/nullforge/LF-T001/`: standard role-loop artifacts.

## Current Repo State

Start gate passed on `task/M2-dataset-studio-fixture-capability-proof` at `8f4aef4 docs(nullforge): record M2 human gate`; branch `task/M3-logic-factory-compiler-proof` was created from that base. The worktree was clean before LF-T001 edits.

## Constraints

LF-T001 is docs/contract only. It may add the LogicCard contract and role-loop artifacts. It must not create fixtures, compiled specs, TestPlans, UI changes, runtime code, schema migrations, package metadata changes, dependency changes, or source-of-truth status updates beyond the ticket scope.

## Forbidden Actions

No AI/model activation, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check for unauthorized engine, test, schema, CI, package, Tauri, bridge, sidecar, dependency, and app paths
- contract keyword scan for lifecycle, required fields, DatasetCapabilityMap, nulls, ablations, generated logic non-claim, compile-pass non-claim, ES.zip/private-data exclusion, and M4 hold language

## Human Gate Triggers

Any need for real/private data, ES.zip, ES-derived fixtures, runtime compiler implementation, engine strategy behavior, bridge/sidecar/Tauri permission expansion, dependency change, package metadata change, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Draft M1.5 full-corpus candidate volumes were excluded because they are marked non-authoritative until audit and human gate. Full ES.zip, private data, local workspace data, engine internals, and runtime app implementation files were excluded because LF-T001 is a docs-only contract ticket.

## Open Questions

None.

Ready for planner: YES
