# LF-T004 Plan

## Purpose

Create deterministic dry-run CompiledLogicSpec and TestPlan bridge fixtures for the valid LF-T003 LogicCard.

## Source Context Used

- LF-T001 LogicCard contract.
- LF-T002 compiler validation/no-leakage contract.
- LF-T003 valid LogicCard fixture and fixture-pack note.
- M2 synthetic fixture manifest and DatasetCapabilityMap.
- Engine bridge contract boundaries.
- Volume 5 CompiledLogicSpec and TestPlan bridge doctrine.
- M3 milestone brief and ticket queue.
- LF-T004 ticket.

## Allowed Files/Folders

- `fixtures/nullforge/m3/compiled/**`
- `fixtures/nullforge/m3/testplans/**`
- `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`
- `plans/nullforge/LF-T004/**`
- `reports/nullforge/LF-T004/**`
- `audits/nullforge/LF-T004/**`

## Forbidden Files/Folders/Actions

Do not touch runtime compiler code, `src/**`, `tests/**`, `schemas/**`, `.github/**`, package metadata, dependency lockfiles, app/Tauri/Rust bridge files, sidecar files, M4 files, ES.zip/private-data paths, existing M2 source files, or source/status indexes. Do not run strategy/backtest commands, execute ResearchCore Engine strategy logic, add bridge commands, activate AI/model/generator behavior, push, merge, release, or make public/product/market claims.

## Step-By-Step Work

1. Create LF-T004 role-loop plan artifacts from curated context.
2. Add a dry-run CompiledLogicSpec JSON fixture for the valid LF-T003 LogicCard.
3. Add a dry-run TestPlan bridge JSON fixture that references the CompiledLogicSpec and explicitly authorizes no engine command.
4. Add `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`.
5. Create implementation report, changed-file inventory, test results, and auditor prompt.
6. Run required git/diff/forbidden-path/JSON/keyword checks.
7. Run fresh audit against LF-T004 ticket, plan, acceptance, reports, and auditor requirements.
8. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for dry-run fixtures
- fixture keyword scan for dry-run, no engine run, no bridge expansion, no evidence, no ES.zip/private data, and M4 hold language

## Security, Privacy, Data, And File-Access Considerations

Fixtures must be deterministic, synthetic, hand-authored dry-run objects. They must not contain real market rows, private data, ES-derived data, local absolute paths, executable code, shell commands, bridge commands, sidecar behavior, runtime authority, or ResearchCore Engine run output.

## Rollback/Repair Route

Repair is limited to LF-T004 fixture/docs and role-loop artifacts. Any need to alter runtime code, engine behavior, packages, schemas, tests, app/Tauri files, bridge/sidecar files, real data, or M4 material triggers a human gate.

## Human Gate Triggers

Real/private data, full ES.zip, ES-derived fixture commit, compiler implementation, generated logic activation/promotion, real TestPlan execution, engine strategy/backtest command, bridge expansion, Tauri permission expansion, sidecar/process work, dependency/package change, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify that LF-T004 is a scoped dry-run fixture/docs ticket, required outputs exist, fixtures parse as JSON, fixtures reference the valid LogicCard, no engine run or bridge expansion occurred, checks are recorded, forbidden paths are untouched, and no human gate was triggered.
