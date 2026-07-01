# PKG-T003 Context Bundle

Date: 2026-07-01
Ticket: PKG-T003 - Unsigned local build spike command plan and stop-gate checklist
Role: Context Curator

## Sources Read

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/M1_HANDOFF.md
- docs/nullforge/milestones/M5/M5_HANDOFF.md
- reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md
- docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md
- docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md
- docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md
- apps/nullforge-desktop/package.json
- apps/nullforge-desktop/src-tauri/tauri.conf.json
- apps/nullforge-desktop/src-tauri/capabilities/default.json
- package MILESTONE/MILESTONE_BRIEF.md
- package MILESTONE/TICKET_QUEUE.md
- package BOUNDARY_CHECKLIST.md

## Context Summary

The app-local package manifest exposes `build` and `tauri` scripts, but PKG-T003 is scoped to command planning and stop-gate documentation. The M6 boundary stops before dependency changes, Tauri config/capability expansion, installer/signing/updater/public release work, generated output commits, and M7/MVP integration. Existing generated-output paths are ignored, but this ticket does not create them.

## Ticket-Specific Context

PKG-T003 should define a local unsigned build/readiness command plan that an owner can execute only under explicit gate conditions. It must explain when to stop rather than continue, especially if a command would create installer artifacts, require signing/updater setup, mutate dependencies, expand Tauri permissions/config, or produce untracked generated outputs that cannot be safely excluded.

Ready for planner: YES
