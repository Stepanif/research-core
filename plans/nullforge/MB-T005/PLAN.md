# MB-T005 Plan

## Purpose

Close M3 as a bounded Logic Factory compiler proof, update source/status truth, and keep M4 paused pending human decision.

## Source Context Used

- M3 package milestone acceptance, handoff template, boundary checklist, and ticket queue.
- LF-T001 through LF-T005 contracts, fixtures, reports, and audits.
- WB-T003 static viewer report and audit.
- M2 accepted handoff, limitations, and human gate.
- Current status and source index.

## Allowed Files/Folders

- `docs/nullforge/milestones/M3/M3_HANDOFF.md`
- `docs/nullforge/milestones/M3/M3_ACCEPTANCE.md`
- `docs/nullforge/milestones/M3/M3_EVIDENCE_MATRIX.md`
- `docs/nullforge/milestones/M3/M3_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `plans/nullforge/MB-T005/**`
- `reports/nullforge/MB-T005/**`
- `audits/nullforge/MB-T005/**`

## Forbidden Files/Folders/Actions

Do not touch runtime code, root schemas/tests, CI, package metadata, dependency lockfiles, Tauri capability files, bridge commands, sidecar files, M4 files, ES.zip/private-data paths, or ResearchCore Engine internals. Do not run strategy/backtest commands, execute compiler/TestPlan/engine behavior, activate AI/model/generator behavior, push, merge, release, or make market/product/public claims.

## Step-By-Step Work

1. Create MB-T005 context and planning artifacts.
2. Add M3 handoff, acceptance, evidence matrix, and limitations/non-claims docs.
3. Update `CURRENT_STATUS.md` to M3 audit PASS/human gate pending and M4 paused.
4. Update `SOURCE_INDEX.md` with M3 source links and status.
5. Create implementation report, changed-file inventory, test results, and auditor prompt.
6. Run required status/diff/forbidden-path/boundary scans.
7. Run fresh audit for MB-T005.
8. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- M3 artifact/audit presence scan
- boundary scan for M3 PASS, human gate pending, M4 paused, no ES.zip/private data, no bridge/sidecar/Tauri/dependency expansion, no AI/model/generator activation, no engine run, and no public/market claims

## Security, Privacy, Data, And File-Access Considerations

MB-T005 is docs/source-status closeout only. It must preserve no private data, no ES.zip, no ES-derived fixtures, no runtime execution, no bridge expansion, no sidecar expansion, no Tauri permission expansion, no dependency addition, no public claims, and M4 pause.

## Rollback/Repair Route

Repair is limited to MB-T005 closeout docs, source/status wording, and role-loop artifacts. Any need to expand implementation scope triggers a human gate.

## Human Gate Triggers

M3 closeout reaches the expected human review gate. M4 package generation or implementation remains unauthorized unless the human later provides a new explicit authorization block.

## Auditor Focus

Verify all M3 ticket audits PASS, closeout docs exist and are honest, source/status updates are bounded, M4 is paused, forbidden actions did not occur, and required checks are recorded.
