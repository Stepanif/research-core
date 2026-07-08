# PKG-T005 Context Bundle

Date: 2026-07-01
Ticket: PKG-T005 - Sidecar/process packaging decision record and no-expansion boundary
Role: Context Curator

## Sources Read

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/M1_HANDOFF.md
- docs/nullforge/milestones/M5/M5_HANDOFF.md
- reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md
- docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md
- docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md
- docs/nullforge/packaging/UNSIGNED_LOCAL_BUILD_SPIKE_COMMAND_PLAN.md
- docs/nullforge/packaging/M6_STOP_GATE_CHECKLIST.md
- docs/nullforge/packaging/TAURI_INSTALLER_SIGNING_UPDATER_DEPENDENCY_GATE_MATRIX.md
- apps/nullforge-desktop/src-tauri/src/main.rs
- package MILESTONE/MILESTONE_BRIEF.md
- package MILESTONE/TICKET_QUEUE.md
- package BOUNDARY_CHECKLIST.md

## Context Summary

The existing app has no packaged Python sidecar. The current bridge smoke uses Rust `Command::new` only for a fixed `.venv-qa-t005\Scripts\python.exe` path and fixed `python -m research_core.cli --help` arguments. Prior docs state this is a temporary dev-only bridge proof, not a sidecar, structured engine operation set, workspace behavior, or packaged runtime.

## Ticket-Specific Context

PKG-T005 should create a sidecar/process packaging decision record that keeps sidecar/process packaging out of M6. It may describe the existing fixed process invocation and explain why it is not packaged sidecar readiness. It must not change Rust code, Tauri config, bridge commands, process behavior, dependencies, or M7 posture.

Ready for planner: YES
