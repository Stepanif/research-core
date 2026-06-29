# PF-T003 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of PF-T003 using:

- `plans/nullforge/PF-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/PF-T003/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/PF-T003/PLAN.md`
- `plans/nullforge/PF-T003/ACCEPTANCE.md`
- `docs/nullforge/milestones/M1.5/M1_5_REPO_IMPORT_AND_SOURCE_REFRESH_PLAN.md`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `reports/nullforge/PF-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/PF-T003/CHANGED_FILES.md`
- `reports/nullforge/PF-T003/TEST_RESULTS.md`
- Extracted package `PROMPTS/PF-T003/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for status/navigation scope, draft non-authority, Decision Ledger unchanged, source-truth preservation, M2 pause, no forbidden files/actions, no implementation, no data/vault/Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
