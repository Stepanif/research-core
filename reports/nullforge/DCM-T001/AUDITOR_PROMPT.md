# DCM-T001 Auditor Prompt

Audit DCM-T001 for one verdict: PASS, HOLD, or REJECT.

Read:

- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_SCHEMA.json`
- `plans/nullforge/DCM-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/DCM-T001/PLAN.md`
- `reports/nullforge/DCM-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/DCM-T001/CHANGED_FILES.md`
- `reports/nullforge/DCM-T001/TEST_RESULTS.md`

Audit focus:

- Status vocabulary and required fields are explicit.
- Quarantine and non-claim rules prevent overclaiming.
- No root schema/runtime/dependency/app/permission/bridge/sidecar/M3 work was introduced.
