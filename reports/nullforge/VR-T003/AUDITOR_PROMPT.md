# VR-T003 Auditor Prompt

Audit VR-T003 against the package auditor requirements.

Verify scoped paths, JSON parse results, deterministic render-state contract, synthetic fixture provenance, no chart-library/dependency/runtime-renderer claim, and no app/dependency/Tauri/bridge/sidecar/engine/M5 changes.

Use:

- `plans/nullforge/VR-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/VR-T003/PLAN.md`
- `plans/nullforge/VR-T003/ACCEPTANCE.md`
- `reports/nullforge/VR-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/VR-T003/CHANGED_FILES.md`
- `reports/nullforge/VR-T003/TEST_RESULTS.md`
- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/render_states/`
- `docs/nullforge/milestones/M4/M4_REPLAY_RENDER_STATE_DRY_RUN.md`

Return PASS/HOLD/REJECT and write audit report, findings, and repair prompt.
