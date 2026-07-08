# WB-T003 Auditor Prompt

Audit WB-T003 against:

- `plans/nullforge/WB-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/WB-T003/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/WB-T003/PLAN.md`
- `plans/nullforge/WB-T003/ACCEPTANCE.md`
- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`
- `reports/nullforge/WB-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/WB-T003/CHANGED_FILES.md`
- `reports/nullforge/WB-T003/TEST_RESULTS.md`
- M3 package `TICKETS/WB-T003/TICKET.md`
- M3 package `PROMPTS/WB-T003/03_AUDITOR_REQUIREMENTS.md`

Verify scope, static/read-only display, M3 proof status coverage, build results, forbidden paths, no runtime file reads, no new bridge calls, no Tauri permission expansion, no sidecar/dependency/package change, no evidence/market claims, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
