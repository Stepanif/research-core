# WB-T006 Acceptance

Date: 2026-07-04
Ticket: WB-T006

## Acceptance Criteria

- App displays a static M7 integrated MVP flow section.
- Section includes M2, M3, M4, M5, M7 trace/receipt, and M8 paused status.
- Section renders blocked claims and runtime boundaries.
- Only `apps/nullforge-desktop/src/App.tsx` and `apps/nullforge-desktop/src/styles.css` are modified for frontend behavior.
- No dependencies, Tauri config/capabilities, bridge commands, sidecar/process behavior, runtime file reads, workspace/filesystem expansion, or M8 behavior are added.
- `pnpm --dir apps/nullforge-desktop build` passes.
- `git diff --check` passes.
