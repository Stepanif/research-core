# LF-T003 Plan

## Purpose

Create a handwritten synthetic LogicCard fixture pack with one expected compile PASS, one expected HOLD, and one expected REJECT.

## Source Context Used

- LF-T001 LogicCard contract.
- LF-T002 compiler validation/no-leakage contract.
- M2 synthetic fixture manifest and DatasetCapabilityMap.
- M2 limitations and human gate.
- Volume 4 fixture and DatasetCapabilityMap doctrine.
- Volume 5 LogicCard/compiler/no-leakage doctrine.
- M3 milestone brief and ticket queue.
- LF-T003 ticket.

## Allowed Files/Folders

- `fixtures/nullforge/m3/logiccards/**`
- `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md`
- `plans/nullforge/LF-T003/**`
- `reports/nullforge/LF-T003/**`
- `audits/nullforge/LF-T003/**`

## Forbidden Files/Folders/Actions

Do not touch runtime compiler code, `src/**`, `tests/**`, `schemas/**`, `.github/**`, package metadata, dependency lockfiles, app/Tauri/Rust bridge files, sidecar files, M4 files, ES.zip/private-data paths, existing M2 source files, or source/status indexes. Do not run strategy/backtest commands, activate AI/model/generator behavior, push, merge, release, or make public/product/market claims.

## Step-By-Step Work

1. Create LF-T003 role-loop plan artifacts from curated context.
2. Add three handwritten JSON LogicCard fixtures under `fixtures/nullforge/m3/logiccards/`.
3. Add `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md` describing fixture purpose, expected compiler outcomes, and non-claims.
4. Create implementation report, changed-file inventory, test results, and auditor prompt.
5. Run required git/diff/forbidden-path/JSON/keyword checks.
6. Run fresh audit against LF-T003 ticket, plan, acceptance, reports, and auditor requirements.
7. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for each LogicCard fixture
- fixture keyword scan for handwritten/synthetic/non-claim boundaries and expected PASS/HOLD/REJECT outcomes

## Security, Privacy, Data, And File-Access Considerations

Fixtures must be hand-authored, deterministic, synthetic, and non-market-claiming. They may reference only accepted M2 synthetic fixture/DCM artifacts and must not contain real market rows, private data, ES-derived data, local absolute paths, generated logic, executable code, shell commands, bridge commands, sidecar behavior, or runtime authority.

## Rollback/Repair Route

Repair is limited to LF-T003 fixture/docs and role-loop artifacts. Any need to alter runtime code, engine behavior, packages, schemas, tests, app/Tauri files, bridge/sidecar files, real data, or M4 material triggers a human gate.

## Human Gate Triggers

Real/private data, full ES.zip, ES-derived fixture commit, compiler implementation, generated logic activation/promotion, TestPlan runtime execution, engine strategy/backtest command, bridge expansion, Tauri permission expansion, sidecar/process work, dependency/package change, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify that LF-T003 is a scoped handwritten fixture/docs ticket, required outputs exist, fixtures parse as JSON, fixtures map to expected PASS/HOLD/REJECT outcomes, fixtures are synthetic and non-claiming, checks are recorded, forbidden paths are untouched, and no human gate was triggered.
