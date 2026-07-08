# M8Z-D6A-R3-T001 Plan

## Purpose

Close post-merge source-of-truth drift after PR #1 merged D6A design authority and R2B deterministic CI repair to `main`.

## Source Context Used

- Live repo `main` at PR #1 merge commit.
- R2B-T001 audit and test results on main.
- R2B-T002 selected return evidence from the verified R3 package.
- D6A design authority docs on main.

## Allowed Files

Only the paths allowed by the R3 prompt: NullForge source-truth docs, R3 role-loop artifacts, R3 milestone docs, and R2B-T002 reports/audits.

## Forbidden Files / Actions

No app/source/test/golden/CI/dependency/Tauri/data/package files. No UI implementation. No merge, cleanup, remote deletion, force push, rebase, release, M9/private alpha, product-validation, trading-validity, market-edge, or financial-advice claim.

## Steps

1. Import R2B-T002 selected reports/audits into repo-local paths if absent.
2. Prepend `CURRENT_STATUS.md` with the R3 post-merge state.
3. Repair `SOURCE_INDEX.md` date/active phase and add links to D6A/R2B/R3 evidence.
4. Append `NF-D0019` to `DECISION_LEDGER.md`.
5. Add R3 milestone closeout docs.
6. Add implementation reports and audit materials.
7. Run required checks and pytest if practical.
8. Commit locally if audit PASS.
9. Stop before push, merge, branch cleanup, or remote branch deletion.

## R2B-T002 Evidence Plan

Import the selected R2B-T002 files exactly from the verified package evidence. These are historical return evidence and not new operational claims.

## Repair Route

If stale header/status remains, repair docs before audit. If forbidden paths changed, reject and revert only own changes. If pytest fails, classify and stop unless failure is clearly unrelated and accepted by audit criteria.

## Human Gate Triggers

Any requested implementation, CI/dependency modification, merge/cleanup, private-alpha/release language, or product/trading/financial claim promotion.
