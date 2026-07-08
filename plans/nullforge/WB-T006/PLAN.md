# WB-T006 Plan

Date: 2026-07-04
Ticket: WB-T006

## Objective

Add a read-only integrated M7 flow section to the existing NullForge desktop proof viewer.

## Steps

1. Add static `mvpIntegrationFlow` data to `App.tsx`.
2. Render the M7 flow section above the existing M5/M4/M3/M2 proof sections.
3. Add scoped CSS for the new section.
4. Add a milestone source note.
5. Run `pnpm --dir apps/nullforge-desktop build` and `git diff --check`.

## Constraints

No dependency changes, Tauri changes, bridge expansion, sidecar/process behavior, engine runs, runtime file reads, workspace/filesystem expansion, release behavior, claim promotion, or M8 execution.
