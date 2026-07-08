# PKG-T004 Context Bundle

Date: 2026-07-01
Ticket: PKG-T004 - Tauri permissions, installer, signing, updater, and dependency gate matrix
Role: Context Curator

## Sources Read

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md
- docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md
- docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md
- docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md
- docs/nullforge/packaging/UNSIGNED_LOCAL_BUILD_SPIKE_COMMAND_PLAN.md
- docs/nullforge/packaging/M6_STOP_GATE_CHECKLIST.md
- apps/nullforge-desktop/package.json
- apps/nullforge-desktop/src-tauri/Cargo.toml
- apps/nullforge-desktop/src-tauri/tauri.conf.json
- apps/nullforge-desktop/src-tauri/capabilities/default.json
- package MILESTONE/MILESTONE_BRIEF.md
- package MILESTONE/TICKET_QUEUE.md
- package BOUNDARY_CHECKLIST.md

## Context Summary

The current Tauri config has `bundle.active` set to `false`, and the default capability has an empty permissions array. The current app-local dependencies and lockfiles already exist from prior tickets and are not changed in M6. Installer, signing, updater, public release, Tauri permission/capability/config expansion, and dependency changes are explicit M6 stop conditions.

## Ticket-Specific Context

PKG-T004 should produce a gate matrix and no-change decision record for dependencies, package managers, Tauri permissions/capabilities/config, bundle settings, installer, signing, updater, and release claims. It should not modify any app-local config or manifests.

Ready for planner: YES
