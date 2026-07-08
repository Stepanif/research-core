# LF-T001 Auditor Prompt

Audit LF-T001 against:

- `plans/nullforge/LF-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/LF-T001/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/LF-T001/PLAN.md`
- `plans/nullforge/LF-T001/ACCEPTANCE.md`
- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `reports/nullforge/LF-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/LF-T001/CHANGED_FILES.md`
- `reports/nullforge/LF-T001/TEST_RESULTS.md`
- M3 package `TICKETS/LF-T001/TICKET.md`
- M3 package `PROMPTS/LF-T001/03_AUDITOR_REQUIREMENTS.md`

Verify scope, required outputs, lifecycle/status/field coverage, DatasetCapabilityMap boundary, null/ablation boundary, generated-logic quarantine, non-claims, required checks, forbidden paths, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
