# LF-T003 Repair Prompt

No repair is required for LF-T003 audit PASS.

If future drift is found, repair must remain limited to:

- `fixtures/nullforge/m3/logiccards/**`
- `docs/nullforge/milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md`
- `plans/nullforge/LF-T003/**`
- `reports/nullforge/LF-T003/**`
- `audits/nullforge/LF-T003/**`

Any runtime compiler code, CompiledLogicSpec/TestPlan expansion beyond scoped tickets, app/Tauri change, bridge/sidecar change, dependency change, ES.zip/private-data use, ResearchCore Engine internal change, public claim, or M4 work requires a new human gate.
