# DCM-T002 Auditor Prompt

Audit DCM-T002 for one verdict: PASS, HOLD, or REJECT.

Read:

- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_DRY_RUN.md`
- `plans/nullforge/DCM-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/DCM-T002/PLAN.md`
- `reports/nullforge/DCM-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/DCM-T002/CHANGED_FILES.md`
- `reports/nullforge/DCM-T002/TEST_RESULTS.md`

Audit focus:

- Output uses DCM-T001 vocabulary.
- Unsupported real-data capabilities are not overclaimed.
- No ES.zip/private data, runtime, dependency, permission, bridge/sidecar, or M3 work was introduced.
