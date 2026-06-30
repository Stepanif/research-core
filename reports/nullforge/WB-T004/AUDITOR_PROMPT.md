# WB-T004 Auditor Prompt

Audit WB-T004 against the package auditor requirements.

Verify scoped paths, static read-only frontend behavior, no dependency/package/Tauri permission/bridge/sidecar/file-read/runtime-data-import expansion, app build result, and boundary/non-claim text.

Use:

- `plans/nullforge/WB-T004/CONTEXT_BUNDLE.md`
- `plans/nullforge/WB-T004/PLAN.md`
- `plans/nullforge/WB-T004/ACCEPTANCE.md`
- `reports/nullforge/WB-T004/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/WB-T004/CHANGED_FILES.md`
- `reports/nullforge/WB-T004/TEST_RESULTS.md`
- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M4/M4_READ_ONLY_VISUAL_REPLAY_VIEWER.md`

Return PASS/HOLD/REJECT and write audit report, findings, and repair prompt.
