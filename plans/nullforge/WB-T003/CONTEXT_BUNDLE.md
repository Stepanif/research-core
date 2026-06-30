# WB-T003 Context Bundle

Date: 2026-06-30
Ticket: WB-T003
Branch: task/M3-logic-factory-compiler-proof

## Ticket Summary

WB-T003 adds a read-only Logic Factory proof viewer to the existing desktop shell. The viewer displays static M3 fixture/proof status without bridge, permission, sidecar, dependency, or filesystem expansion.

## M3 Mission Slice

Add a bounded static UI panel showing LF-T003 LogicCard expected statuses, LF-T004 dry-run CompiledLogicSpec/TestPlan status, and LF-T005 declared controls. The panel must not read files at runtime, execute compiler logic, execute TestPlans, call a new bridge command, or request permissions.

## M2 Carryforward Boundary

M2 accepted a static DatasetCapabilityMap viewer pattern in WB-T002. WB-T003 may extend the existing static proof-surface UI pattern, but must not expand Tauri permissions, bridge command surface, sidecar/process behavior, dependencies, runtime data import, or ResearchCore Engine behavior.

## Relevant Doctrine

- Read-only proof displays may show audited static metadata.
- Generated logic is not evidence.
- Compile pass is legal-to-test only, not evidence or market edge.
- CompiledLogicSpec and TestPlan fixtures are dry-run only in M3.
- Required nulls and ablations are declared, not run.
- M4 remains paused.

## Active Source Docs

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `docs/nullforge/logic/NULL_ABLATION_POLICY.md`
- `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md`
- `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`
- `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`
- `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- `fixtures/nullforge/m3/logiccards/hold_ambiguous_intrabar_logiccard.json`
- `fixtures/nullforge/m3/logiccards/reject_future_leakage_logiccard.json`
- `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`
- `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json`
- `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json`
- `docs/nullforge/milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md`
- `reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md`
- M3 package `MILESTONE/MILESTONE_BRIEF.md`
- M3 package `MILESTONE/TICKET_QUEUE.md`
- M3 package `TICKETS/WB-T003/TICKET.md`

## Relevant Existing Repo Files/Folders

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `apps/nullforge-desktop/package.json`
- `docs/nullforge/milestones/M3/`: M3 proof documentation.
- `plans/nullforge/WB-T003/`, `reports/nullforge/WB-T003/`, `audits/nullforge/WB-T003/`: standard role-loop artifacts.

## Current Repo State

LF-T001 through LF-T005 are committed on `task/M3-logic-factory-compiler-proof`. The worktree was clean before WB-T003 work began.

## Constraints

WB-T003 may modify only bounded existing frontend display files and add docs/role-loop artifacts. It must not add package metadata, dependencies, Tauri permissions, bridge commands, sidecars, filesystem access, runtime file reads, compiler execution, TestPlan execution, or M4 work.

## Forbidden Actions

No AI/model activation, generator execution, generated-logic promotion, market edge claim, financial-advice claim, live-trading claim, real strategy/backtest run, ResearchCore Engine strategy execution, full ES.zip import, private data use, ES-derived fixture commit, Tauri permission expansion, bridge expansion, sidecar/process work, dependency addition, push, merge, release, public claim, M4 start, or M4 package generation.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- frontend build: `pnpm --dir apps/nullforge-desktop build`
- scan for static/read-only/no runtime file read/no bridge expansion/no permission expansion/no M4 language

## Human Gate Triggers

Any need for new dependencies, package metadata changes, Tauri permission expansion, bridge command expansion, sidecar/process work, runtime file reads/imports, compiler/TestPlan execution, real/private data, ES.zip, ES-derived fixture material, root schema/test/CI change, public/release claim, M4 work, or scope expansion.

## Excluded Context

Runtime engine internals, Tauri Rust command files, capability files, package metadata, ES.zip/private data, local workspace data, and draft M1.5 candidate volumes were excluded because WB-T003 is a bounded read-only frontend display ticket.

## Open Questions

None.

Ready for planner: YES
