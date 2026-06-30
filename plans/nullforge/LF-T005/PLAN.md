# LF-T005 Plan

## Purpose

Attach null and ablation required-control artifacts to the M3 fixture set.

## Source Context Used

- LF-T001 LogicCard contract.
- LF-T002 compiler validation/no-leakage contract.
- LF-T003 valid LogicCard fixture.
- LF-T004 CompiledLogicSpec and TestPlan dry-run fixtures.
- Volume 5 null/ablation and compiler doctrine.
- M2 limitations and human gate.
- M3 milestone brief and ticket queue.
- LF-T005 ticket.

## Allowed Files/Folders

- `docs/nullforge/logic/NULL_ABLATION_POLICY.md`
- `fixtures/nullforge/m3/controls/**`
- `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`
- `plans/nullforge/LF-T005/**`
- `reports/nullforge/LF-T005/**`
- `audits/nullforge/LF-T005/**`

## Forbidden Files/Folders/Actions

Do not touch runtime compiler/control code, `src/**`, `tests/**`, `schemas/**`, `.github/**`, package metadata, dependency lockfiles, app/Tauri/Rust bridge files, sidecar files, M4 files, ES.zip/private-data paths, existing M2 source files, or source/status indexes. Do not run controls, run strategies/backtests, execute ResearchCore Engine logic, add bridge commands, activate AI/model/generator behavior, push, merge, release, or make public/product/market claims.

## Step-By-Step Work

1. Create LF-T005 role-loop plan artifacts from curated context.
2. Add `docs/nullforge/logic/NULL_ABLATION_POLICY.md`.
3. Add one required-controls JSON fixture linking the valid LogicCard, CompiledLogicSpec, and TestPlan dry-run fixture.
4. Add `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`.
5. Create implementation report, changed-file inventory, test results, and auditor prompt.
6. Run required git/diff/forbidden-path/JSON/keyword checks.
7. Run fresh audit against LF-T005 ticket, plan, acceptance, reports, and auditor requirements.
8. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for required-controls fixture
- keyword scan for nulls, ablations, declared-only, not run, not evidence, no engine run, no ES.zip/private data, and M4 hold language

## Security, Privacy, Data, And File-Access Considerations

Control fixtures must be deterministic, synthetic, hand-authored, declared-only, and non-evidentiary. They must not contain real market rows, private data, ES-derived data, local absolute paths, executable code, shell commands, bridge commands, sidecar behavior, runtime authority, or ResearchCore Engine run output.

## Rollback/Repair Route

Repair is limited to LF-T005 docs/control fixture and role-loop artifacts. Any need to alter runtime code, engine behavior, packages, schemas, tests, app/Tauri files, bridge/sidecar files, real data, or M4 material triggers a human gate.

## Human Gate Triggers

Real/private data, full ES.zip, ES-derived fixture commit, compiler/control implementation, generated logic activation/promotion, real TestPlan execution, engine strategy/backtest command, bridge expansion, Tauri permission expansion, sidecar/process work, dependency/package change, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify that LF-T005 is a scoped docs/fixture ticket, required outputs exist, control fixture parses as JSON, controls are linked and declared-only, no engine run or evidence claim occurred, checks are recorded, forbidden paths are untouched, and no human gate was triggered.
