# MB-T004 Auditor Prompt

You are the fresh auditor for MB-T004 - M2 Dataset Studio proof handoff, audit, and M3 hold.

Read:

- plans/nullforge/MB-T004/CONTEXT_BUNDLE.md
- plans/nullforge/MB-T004/CONTEXT_BUNDLE_MANIFEST.md
- plans/nullforge/MB-T004/PLAN.md
- plans/nullforge/MB-T004/ACCEPTANCE.md
- reports/nullforge/MB-T004/IMPLEMENTATION_REPORT.md
- reports/nullforge/MB-T004/CHANGED_FILES.md
- reports/nullforge/MB-T004/TEST_RESULTS.md
- docs/nullforge/milestones/M2/M2_HANDOFF.md
- docs/nullforge/milestones/M2/M2_ACCEPTANCE.md
- docs/nullforge/milestones/M2/M2_EVIDENCE_MATRIX.md
- docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md
- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md

Audit focus:

- All M2 ticket audits DS-T001, DS-T002, DS-T003, DCM-T001, DCM-T002, WB-T002, MB-T004 exist and PASS.
- Scope matches MB-T004 docs/evidence closeout.
- No full ES.zip/private data/ES-derived fixture.
- No unapproved dependencies, Tauri permissions, bridge expansion, sidecar expansion, app/engine/schema/test/CI/release work, public claims, or M3 start.
- Status/source updates are evidence-bounded and do not mark human acceptance.

Create:

- audits/nullforge/MB-T004/AUDIT_REPORT.md
- audits/nullforge/MB-T004/FINDINGS.md
- audits/nullforge/MB-T004/REPAIR_PROMPT.md

Return exactly one: PASS, HOLD, or REJECT.
