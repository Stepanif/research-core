# MB-T002 Test Results

Ticket: `MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate`

Date: `2026-06-29`

## Test Scope

MB-T002 permits docs/evidence checks only. No app build, Rust compile/check, Tauri dev/run, Python CLI run, runtime bridge invocation, UI click, screenshot, install, environment repair, full tests, or docs build was run as MB-T002 evidence.

## Commands Run

| Command/check | Result | Notes |
|---|---:|---|
| `git branch --show-current` | PASS | Confirmed branch `main`, then later `docs/MB-T002-m1-desktop-bridge-proof-handoff`. |
| `git status --short` before branch creation | PASS | No output. |
| `git switch main` | PASS | Already on `main`; up to date with `origin/main`. |
| `git pull --ff-only` | PASS | Approved outside-sandbox rerun returned `Already up to date.` |
| `git switch -c docs/MB-T002-m1-desktop-bridge-proof-handoff` | PASS | Created scoped MB-T002 branch. |
| `Test-Path` checks for specified external launcher root and prompts before restore | INFO | Exact extracted launcher root was initially absent. |
| `tar -tf C:\Users\Filip\Downloads\NullForge_MB_T002_Launcher_Path_Restore_v0_1.zip` | PASS | Approved read-only listing showed expected launcher tree and prompts. |
| `tar -xOf ... README_RESTORE_PATH.md` | PASS | Approved read-only stdout extraction showed restore instructions. |
| `Expand-Archive ... -DestinationPath C:\Users\Filip\Downloads` | PASS | Approved restore of external input path; no repo files changed. |
| `Get-Content` on exact curator/planner/ticket paths | PASS | Restored paths were readable. |
| `rg --files -g AGENTS.md` | PASS | No repo `AGENTS.md` files found. |
| `Test-Path` for `plans/nullforge/MB-T002`, `reports/nullforge/MB-T002`, `audits/nullforge/MB-T002` before start | PASS | All were absent before MB-T002, confirming unstarted state. |
| `rg -n "MB-T002" docs plans reports audits` before start | PASS | Found only historical references; no MB-T002 artifact directories. |
| `git status --short` after planner files | PASS | Only expected untracked `plans/nullforge/MB-T002/`. |
| `git status --short` after implementation docs | PASS_WITH_EXPECTED_DIRTY | Shows modified `docs/nullforge/CURRENT_STATUS.md`, `docs/nullforge/SOURCE_INDEX.md`, and expected untracked MB-T002 docs/plans/reports. |
| `git diff --name-only` | PASS | Tracked diffs limited to `docs/nullforge/CURRENT_STATUS.md` and `docs/nullforge/SOURCE_INDEX.md`; untracked files are listed by `git status`. |
| `git diff --check` | PASS_WITH_WARNING | No whitespace errors; Git warned `CURRENT_STATUS.md` CRLF will be replaced by LF when touched. |
| `git diff --name-only -- apps/nullforge-desktop src tests schemas fixtures docs/reference tools .github README.md package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock` | PASS | No forbidden tracked-path diff output. |
| `Test-Path` checks for M1 handoff, milestone matrix, and implementor prompt | PASS | Required docs/plans exist. |
| `rg -n "^Decision: (PASS|HOLD)"` over direct M1 audit reports | PASS | Direct verdicts match expected: `DA-T003` `HOLD`; all other direct tickets `PASS`. |
| `rg -n "M1_MB_T002_IMPLEMENTED_AUDIT_PENDING|MB-T002 implemented - audit pending|M1.5 remains unauthorized|M2 remains paused"` | PASS | Status/source contain audit-pending and gate language. |
| `rg -n "DA-T003.*HOLD|DA-T003-RESUME.*PASS|engine.cli_help_smoke|NOT_PROVEN|No screenshot|No button-click|M1.5|M2 remains paused|not generated|not authorized"` | PASS | Closeout docs contain expected proof/non-proof and gate language. |
| `rg -n "MB-T002.*not started|M1 is closed|M1.5 is authorized|M2 started|retroactively PASS|functional MVP|release-ready"` | PASS_WITH_EXPECTED_HITS | Hits are expected non-goal/incorrect-interpretation text only; no unsupported promotion found. |
| `Test-Path` checks for required MB-T002 report files | PASS | Implementation report, changed-files report, test-results report, and auditor prompt all exist. |
| Markdown link check for changed docs | PASS | Final rerun after report creation returned `PASS: all checked repo-local Markdown links resolve`. |
| Final `git status --short` | PASS_WITH_EXPECTED_DIRTY | Shows only expected MB-T002 docs/plans/reports and modified status/source index. |
| Final `git diff --check` | PASS_WITH_WARNING | No whitespace errors; Git warned `CURRENT_STATUS.md` CRLF will be replaced by LF when touched. |
| Final forbidden-path diff check | PASS | No forbidden tracked-path diff output. |

## Skipped Checks

| Skipped check | Reason |
|---|---|
| `pnpm --dir apps/nullforge-desktop build` | Runtime/build evidence reruns are forbidden for MB-T002. |
| `cargo check --manifest-path apps/nullforge-desktop/src-tauri/Cargo.toml` | Runtime/build evidence reruns are forbidden for MB-T002. |
| `pnpm --dir apps/nullforge-desktop tauri dev` | Runtime/app launch evidence reruns are forbidden for MB-T002. |
| `.venv-qa-t005\Scripts\python.exe -m research_core.cli --help` | New Python CLI runtime evidence is forbidden for MB-T002. |
| UI click or screenshot capture | New UI interaction/visual evidence is forbidden for MB-T002. |
| Full tests/docs build/CI smoke | Outside MB-T002 docs/evidence scope. |

## Environment Notes

Several sandboxed commands that touched external Downloads paths or scripted large existing docs failed with `CreateProcessWithLogonW failed: 2`; approved outside-sandbox reruns were used where required. The repo changes remain within the MB-T002 allowed paths.

## Test Verdict

`PASS`

Ready for fresh independent MB-T002 audit.
