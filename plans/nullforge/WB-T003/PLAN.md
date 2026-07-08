# WB-T003 Plan

## Purpose

Add a static read-only Logic Factory proof viewer to the existing NullForge desktop shell.

## Source Context Used

- LF-T001 through LF-T005 contracts, fixtures, and dry-run docs.
- Existing WB-T002 static DatasetCapabilityMap display pattern.
- Existing desktop app `App.tsx`, `styles.css`, and app-local build script.
- M2 limitations and human gate.
- M3 milestone brief and ticket queue.
- WB-T003 ticket.

## Allowed Files/Folders

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`
- `plans/nullforge/WB-T003/**`
- `reports/nullforge/WB-T003/**`
- `audits/nullforge/WB-T003/**`

## Forbidden Files/Folders/Actions

Do not touch package metadata, dependency lockfiles, Tauri capability files, Tauri Rust command files, sidecar files, runtime compiler code, `src/**`, root `tests/**`, root `schemas/**`, `.github/**`, ES.zip/private-data paths, existing M2 source files, or M4 files. Do not add runtime file reads, bridge calls, compiler execution, TestPlan execution, strategy/backtest commands, AI/model/generator behavior, push, merge, release, or public/product/market claims.

## Step-By-Step Work

1. Create WB-T003 role-loop plan artifacts from curated context.
2. Add static M3 Logic Factory proof metadata constants to `App.tsx`.
3. Add a read-only Logic Factory section that displays LogicCard PASS/HOLD/REJECT expectations, dry-run flow, artifact references, and non-claims.
4. Add CSS for the new section using existing proof-surface visual patterns.
5. Add `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`.
6. Create implementation report, changed-file inventory, test results, and auditor prompt.
7. Run required git/diff/forbidden-path/build/scan checks.
8. Run fresh audit against WB-T003 ticket, plan, acceptance, reports, and auditor requirements.
9. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- `pnpm --dir apps/nullforge-desktop build`
- scan for static/read-only/no runtime file read/no bridge expansion/no permission expansion/no M4 language

## Security, Privacy, Data, And File-Access Considerations

The UI must use static constants only. It must not read fixture files at runtime, import datasets, scan workspace files, call new Tauri commands, add permissions, add sidecars, execute compiler/TestPlan logic, activate AI/model behavior, or expose private/local data.

## Rollback/Repair Route

Repair is limited to the two frontend display files and WB-T003 docs/role-loop artifacts. Any need to alter package metadata, dependencies, Tauri permissions, bridge/sidecar files, runtime code, real data, or M4 material triggers a human gate.

## Human Gate Triggers

New dependency, package metadata change, Tauri permission expansion, bridge command expansion, sidecar/process work, runtime file read/import, compiler/TestPlan execution, real/private data, full ES.zip, ES-derived fixture commit, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify scoped frontend files only, static/read-only M3 display, no runtime authority expansion, build pass, required checks, forbidden paths, and no human gate trigger.
