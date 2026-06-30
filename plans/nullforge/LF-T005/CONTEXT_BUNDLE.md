# LF-T005 Context Bundle

Date: 2026-06-30
Ticket: LF-T005
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

LF-T005 attaches null and ablation requirement artifacts to the M3 fixture set so controls are first-class before any evidence claim.

## M3 Mission Slice

Create a docs-local null/ablation policy and a deterministic required-controls fixture that links the valid LogicCard, CompiledLogicSpec, and TestPlan dry-run artifacts. Controls are declared only and not run.

## M2 Carryforward Boundary

M2 is accepted only as a synthetic OHLCV fixture and DatasetCapabilityMap proof. LF-T005 may reference M2 synthetic fixture/DCM artifacts already used by LF-T003/LF-T004, but it must not import full ES.zip, private data, ES-derived rows, real market data, runtime imports, bridge commands, sidecars, Tauri permissions, dependencies, or ResearchCore Engine internals.

## Relevant Doctrine

- Nulls and ablations are first-class controls.
- Controls must be declared before test/run evidence.
- Nulls and ablations are not evidence by themselves.
- Nulls and ablations must preserve no-leakage rules and split boundaries.
- Compile pass and TestPlan dry-run are not market edge or evidence.
- LF-T005 authorizes no engine run.

## Active Source Docs

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`
- `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json`
- `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`
- `docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- `docs/nullforge/blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/LF-T005/TICKET.md`

## Relevant Existing Repo Files/Folders

- `docs/nullforge/logic/`: LogicCard and compiler contracts; new null/ablation policy.
- `fixtures/nullforge/m3/logiccards/`: LF-T003 LogicCard fixtures.
- `fixtures/nullforge/m3/compiled/`: LF-T004 CompiledLogicSpec fixture.
- `fixtures/nullforge/m3/testplans/`: LF-T004 TestPlan fixture.
- `fixtures/nullforge/m3/controls/`: new LF-T005 required-controls fixture folder.
- `docs/nullforge/milestones/M3/`: M3 fixture/control documentation.
- `plans/nullforge/LF-T005/`, `reports/nullforge/LF-T005/`, `audits/nullforge/LF-T005/`: standard role-loop artifacts.

## Current Repo State

LF-T001 through LF-T004 are committed on `task/M3-logic-factory-compiler-proof`. The worktree was clean before LF-T005 work began.

## Constraints

LF-T005 may add a null/ablation policy doc, declared-only control fixture, M3 control documentation, and role-loop artifacts only. It must not run controls, generate evidence, create engine artifacts, expand bridge/app/Tauri behavior, add dependencies, or update source/status indexes outside the ticket scope.

## Forbidden Actions

No AI/model activation, generator execution, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for required-controls fixture
- keyword scan for nulls, ablations, declared-only, not run, not evidence, no engine run, no ES.zip/private data, and M4 hold language

## Human Gate Triggers

Any need for real/private data, ES.zip, ES-derived fixture material, runtime control generation, engine strategy behavior, actual bridge command execution, bridge/sidecar/Tauri permission expansion, dependency change, package metadata change, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Runtime engine/app files, ES.zip/private data, local workspace data, bridge implementation files, and draft M1.5 candidate volumes were excluded because LF-T005 is a declared-controls docs/fixture ticket.

## Open Questions

None.

Ready for planner: YES
