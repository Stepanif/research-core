# WB-T003 Repair Prompt

No repair is required for WB-T003 audit PASS.

If future drift is found, repair must remain limited to:

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`
- `plans/nullforge/WB-T003/**`
- `reports/nullforge/WB-T003/**`
- `audits/nullforge/WB-T003/**`

Any runtime compiler behavior, TestPlan execution, bridge/sidecar change, app/Tauri permission change, dependency/package change, ES.zip/private-data use, ResearchCore Engine internal change, public claim, or M4 work requires a new human gate.
