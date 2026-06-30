# LF-T005 Repair Prompt

No repair is required for LF-T005 audit PASS.

If future drift is found, repair must remain limited to:

- `docs/nullforge/logic/NULL_ABLATION_POLICY.md`
- `fixtures/nullforge/m3/controls/**`
- `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`
- `plans/nullforge/LF-T005/**`
- `reports/nullforge/LF-T005/**`
- `audits/nullforge/LF-T005/**`

Any runtime compiler/control code, control execution, engine execution, bridge/sidecar change, app/Tauri permission change, dependency change, ES.zip/private-data use, ResearchCore Engine internal change, public claim, or M4 work requires a new human gate.
