# LF-T002 Auditor Prompt

Audit LF-T002 against:

- `plans/nullforge/LF-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/LF-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/LF-T002/PLAN.md`
- `plans/nullforge/LF-T002/ACCEPTANCE.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `reports/nullforge/LF-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/LF-T002/CHANGED_FILES.md`
- `reports/nullforge/LF-T002/TEST_RESULTS.md`
- M3 package `TICKETS/LF-T002/TICKET.md`
- M3 package `PROMPTS/LF-T002/03_AUDITOR_REQUIREMENTS.md`

Verify scope, required outputs, compiler validation coverage, PASS/HOLD/REJECT semantics, no-leakage timing rules, DatasetCapabilityMap dependency rules, failure-code coverage, non-claims, required checks, forbidden paths, and human gate handling.

Return exactly one verdict: PASS, HOLD, or REJECT.
