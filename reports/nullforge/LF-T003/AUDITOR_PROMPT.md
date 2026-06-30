# LF-T003 Auditor Prompt

Audit LF-T003 against:

- `plans/nullforge/LF-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/LF-T003/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/LF-T003/PLAN.md`
- `plans/nullforge/LF-T003/ACCEPTANCE.md`
- `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- `fixtures/nullforge/m3/logiccards/hold_ambiguous_intrabar_logiccard.json`
- `fixtures/nullforge/m3/logiccards/reject_future_leakage_logiccard.json`
- `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md`
- `reports/nullforge/LF-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/LF-T003/CHANGED_FILES.md`
- `reports/nullforge/LF-T003/TEST_RESULTS.md`
- M3 package `TICKETS/LF-T003/TICKET.md`
- M3 package `PROMPTS/LF-T003/03_AUDITOR_REQUIREMENTS.md`

Verify scope, required outputs, JSON parse results, handwritten/synthetic provenance, expected PASS/HOLD/REJECT fixture coverage, non-claims, required checks, forbidden paths, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
