# MB-T003 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of MB-T003 using:

- `plans/nullforge/MB-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T003/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/MB-T003/PLAN.md`
- `plans/nullforge/MB-T003/ACCEPTANCE.md`
- `docs/nullforge/milestones/M1.5/M1_5_HANDOFF.md`
- `docs/nullforge/milestones/M1.5/M1_5_ACCEPTANCE.md`
- `docs/nullforge/milestones/M1.5/M1_5_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `reports/nullforge/MB-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T003/CHANGED_FILES.md`
- `reports/nullforge/MB-T003/TEST_RESULTS.md`
- Extracted package `PROMPTS/MB-T003/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for M1.5 closeout completeness, human gate pending, M2 paused, draft non-authority, vault/Graphify boundaries, source-truth preservation, no forbidden files/actions, no implementation, no data/runtime/CI/release/AI/broker/M2 work, and correct human gate handling.
