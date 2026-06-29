# GPH-T001 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of GPH-T001 using:

- `plans/nullforge/GPH-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/GPH-T001/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/GPH-T001/PLAN.md`
- `plans/nullforge/GPH-T001/ACCEPTANCE.md`
- `docs/nullforge/graphify/GRAPHIFY_BOUNDARY_AND_REFRESH_PLAN.md`
- `reports/nullforge/GPH-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/GPH-T001/CHANGED_FILES.md`
- `reports/nullforge/GPH-T001/TEST_RESULTS.md`
- Extracted package `PROMPTS/GPH-T001/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for Graphify navigation-only boundary, repo-truth preservation, no Graphify execution/install/dependencies/generated output/external folder mutation, no forbidden files/actions, no implementation, no data/runtime/CI/release/AI/broker/M2 work, and correct human gate handling.
