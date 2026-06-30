# LF-T005 Auditor Prompt

Audit LF-T005 against:

- `plans/nullforge/LF-T005/CONTEXT_BUNDLE.md`
- `plans/nullforge/LF-T005/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/LF-T005/PLAN.md`
- `plans/nullforge/LF-T005/ACCEPTANCE.md`
- `docs/nullforge/logic/NULL_ABLATION_POLICY.md`
- `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json`
- `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`
- `reports/nullforge/LF-T005/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/LF-T005/CHANGED_FILES.md`
- `reports/nullforge/LF-T005/TEST_RESULTS.md`
- M3 package `TICKETS/LF-T005/TICKET.md`
- M3 package `PROMPTS/LF-T005/03_AUDITOR_REQUIREMENTS.md`

Verify scope, required outputs, JSON parse result, declared-control linkage, null/ablation visibility, no control execution, no engine run, no bridge expansion, no evidence/market claims, required checks, forbidden paths, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
