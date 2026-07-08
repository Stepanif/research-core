# M8Z-D6A-R3-T001 Auditor Prompt

Audit the R3 post-merge source-of-truth closeout only.

## Required Verdict

Return exactly one of:

- PASS
- HOLD
- REJECT

## Audit Criteria

PASS requires:

- `docs/nullforge/CURRENT_STATUS.md` top block accurately records PR #1 merged and R3 closeout state.
- `docs/nullforge/SOURCE_INDEX.md` no longer identifies M8R as active and links D6A/R2B/R2B-T002/R3 sources.
- R2B-T002 merge/cleanup evidence is imported or clearly summarized repo-locally.
- `docs/nullforge/DECISION_LEDGER.md` is updated or explicitly judged not needed.
- Changed paths are limited to allowed docs/source-of-truth/report/audit paths.
- No forbidden code/source/test/CI/dependency/app/Tauri/data paths are changed.
- No unauthorized implementation, private-alpha, release, product-validation, trading-validity, market-edge, or financial-advice claims are made.
- Required checks ran or skips are justified.
- Next action is D6B static previews or a separately authorized UI implementation package, not M9/private alpha.
