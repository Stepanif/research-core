# FC-T003 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of FC-T003 using:

- `plans/nullforge/FC-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/FC-T003/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/FC-T003/PLAN.md`
- `plans/nullforge/FC-T003/ACCEPTANCE.md`
- `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md`
- `docs/nullforge/milestones/M1.5/M1_5_EXPANDED_VOLUME_PROMPT_INDEX.md`
- `reports/nullforge/FC-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/FC-T003/CHANGED_FILES.md`
- `reports/nullforge/FC-T003/TEST_RESULTS.md`
- Extracted package `PROMPTS/FC-T003/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for acceptance satisfaction, scope control, source-truth preservation, prompt non-authority, non-implementation, no forbidden files/actions, no data/vault/Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
