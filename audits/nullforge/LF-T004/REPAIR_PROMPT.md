# LF-T004 Repair Prompt

No repair is required for LF-T004 audit PASS.

If future drift is found, repair must remain limited to:

- `fixtures/nullforge/m3/compiled/**`
- `fixtures/nullforge/m3/testplans/**`
- `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`
- `plans/nullforge/LF-T004/**`
- `reports/nullforge/LF-T004/**`
- `audits/nullforge/LF-T004/**`

Any runtime compiler code, engine execution, bridge/sidecar change, app/Tauri permission change, dependency change, ES.zip/private-data use, ResearchCore Engine internal change, public claim, or M4 work requires a new human gate.
