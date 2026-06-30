# LF-T004 Auditor Prompt

Audit LF-T004 against:

- `plans/nullforge/LF-T004/CONTEXT_BUNDLE.md`
- `plans/nullforge/LF-T004/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/LF-T004/PLAN.md`
- `plans/nullforge/LF-T004/ACCEPTANCE.md`
- `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`
- `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json`
- `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`
- `reports/nullforge/LF-T004/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/LF-T004/CHANGED_FILES.md`
- `reports/nullforge/LF-T004/TEST_RESULTS.md`
- M3 package `TICKETS/LF-T004/TICKET.md`
- M3 package `PROMPTS/LF-T004/03_AUDITOR_REQUIREMENTS.md`

Verify scope, required outputs, JSON parse results, dry-run-only semantics, valid LogicCard linkage, no engine run, no bridge expansion, no Tauri permission expansion, no evidence/market claims, required checks, forbidden paths, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
