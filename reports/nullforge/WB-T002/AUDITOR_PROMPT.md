# WB-T002 Auditor Prompt

You are the fresh auditor for WB-T002 - Read-only Dataset Studio capability viewer.

Read:

- plans/nullforge/WB-T002/CONTEXT_BUNDLE.md
- plans/nullforge/WB-T002/CONTEXT_BUNDLE_MANIFEST.md
- plans/nullforge/WB-T002/PLAN.md
- plans/nullforge/WB-T002/ACCEPTANCE.md
- reports/nullforge/WB-T002/IMPLEMENTATION_REPORT.md
- reports/nullforge/WB-T002/CHANGED_FILES.md
- reports/nullforge/WB-T002/TEST_RESULTS.md
- docs/nullforge/milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md
- apps/nullforge-desktop/src/App.tsx
- apps/nullforge-desktop/src/styles.css

Audit focus:

- Scope matches WB-T002.
- Required artifacts exist.
- DCM display is static/read-only and based on DCM-T002 output.
- No ES.zip, ES-derived data, private data, local absolute path, file read/import workflow, Tauri permission/capability expansion, bridge/sidecar expansion, dependency/package-manager change, root engine/schema/test change, CI/release, AI/model, broker/live, public claim, or M3 work.
- Required checks pass or any skip is justified.
- Existing engine.cli_help_smoke behavior remains unchanged.

Create:

- audits/nullforge/WB-T002/AUDIT_REPORT.md
- audits/nullforge/WB-T002/FINDINGS.md
- audits/nullforge/WB-T002/REPAIR_PROMPT.md

Return exactly one status: PASS, HOLD, or REJECT.
