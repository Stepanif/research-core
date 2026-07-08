# DS-T002 Auditor Prompt

Audit DS-T002 for one verdict: PASS, HOLD, or REJECT.

Read:

- `plans/nullforge/DS-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/DS-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/DS-T002/PLAN.md`
- `plans/nullforge/DS-T002/ACCEPTANCE.md`
- `docs/nullforge/milestones/M2/M2_RAW_DATA_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md`
- `reports/nullforge/DS-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/DS-T002/CHANGED_FILES.md`
- `reports/nullforge/DS-T002/TEST_RESULTS.md`

Audit focus:

- DS-T002 remains docs-only.
- Policy excludes full ES.zip, ES-derived fixtures, private/local data, raw data dumps, and external workspace data.
- Policy permits only later deterministic synthetic fixture creation.
- No forbidden path or M3 work was introduced.
