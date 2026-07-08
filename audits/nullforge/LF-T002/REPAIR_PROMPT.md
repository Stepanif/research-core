# LF-T002 Repair Prompt

No repair is required for LF-T002 audit PASS.

If future drift is found, repair must remain limited to:

- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `plans/nullforge/LF-T002/**`
- `reports/nullforge/LF-T002/**`
- `audits/nullforge/LF-T002/**`

Any runtime compiler code, fixture expansion, app/Tauri change, bridge/sidecar change, dependency change, ES.zip/private-data use, ResearchCore Engine internal change, public claim, or M4 work requires a new human gate.
