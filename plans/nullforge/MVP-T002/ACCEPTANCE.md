# MVP-T002 Acceptance

Date: 2026-07-04
Ticket: MVP-T002

## Acceptance Criteria

- Trace manifest JSON exists under `fixtures/nullforge/m7/mvp_trace/`.
- Manifest links M2, M3, M4, M5, M7 viewer input, and M8 hold steps.
- Manifest states `runtime_status` is `NOT_EXECUTABLE`.
- Manifest blocks real engine runs, data import, ES.zip/private data, bridge/sidecar/Tauri expansion, owner validation, market-edge claims, financial-advice claims, and release claims.
- `git diff --check` passes.
