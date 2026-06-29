# FC-T001 Auditor Prompt

Audit FC-T001 using:

- `plans/nullforge/FC-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/FC-T001/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/FC-T001/PLAN.md`
- `plans/nullforge/FC-T001/ACCEPTANCE.md`
- `reports/nullforge/FC-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/FC-T001/CHANGED_FILES.md`
- `reports/nullforge/FC-T001/TEST_RESULTS.md`
- package `PROMPTS/FC-T001/03_AUDITOR_REQUIREMENTS.md`

Create:

- `audits/nullforge/FC-T001/AUDIT_REPORT.md`
- `audits/nullforge/FC-T001/FINDINGS.md`
- `audits/nullforge/FC-T001/REPAIR_PROMPT.md`

Return exactly one: `PASS`, `HOLD`, or `REJECT`.

Audit for scope, acceptance, source truth, forbidden path/action compliance, M2 pause, no product implementation, no data/fixtures, no external vault mutation, and no claim promotion.
