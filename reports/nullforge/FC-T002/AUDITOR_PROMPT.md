# FC-T002 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of FC-T002 using:

- `plans/nullforge/FC-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/FC-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/FC-T002/PLAN.md`
- `plans/nullforge/FC-T002/ACCEPTANCE.md`
- `docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md`
- `reports/nullforge/FC-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/FC-T002/CHANGED_FILES.md`
- `reports/nullforge/FC-T002/TEST_RESULTS.md`
- Extracted package `PROMPTS/FC-T002/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for acceptance satisfaction, scope control, source-truth preservation, non-implementation, no forbidden files/actions, no silent supersession, no data/vault/Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
