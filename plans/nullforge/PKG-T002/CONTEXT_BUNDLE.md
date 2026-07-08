# PKG-T002 Context Bundle

Date: 2026-07-01
Ticket: PKG-T002 - App/engine packaging inventory and build-output exclusion policy
Role: Context Curator

## Sources Read

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/M1_HANDOFF.md
- docs/nullforge/milestones/M5/M5_HANDOFF.md
- reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md
- docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md
- apps/nullforge-desktop/package.json
- apps/nullforge-desktop/.gitignore
- apps/nullforge-desktop/pnpm-workspace.yaml
- apps/nullforge-desktop/vite.config.ts
- apps/nullforge-desktop/src-tauri/Cargo.toml
- apps/nullforge-desktop/src-tauri/tauri.conf.json
- apps/nullforge-desktop/src-tauri/capabilities/default.json
- apps/nullforge-desktop/src-tauri/src/main.rs
- package MILESTONE/MILESTONE_BRIEF.md
- package MILESTONE/TICKET_QUEUE.md
- package BOUNDARY_CHECKLIST.md

## Inventory Findings

The current desktop app is app-local under `apps/nullforge-desktop/`. The root repo has no root `package.json` and no root `pnpm-lock.yaml`. The app-local `package.json` has scripts for `dev`, `build`, `preview`, and `tauri`; M6 did not run them for this ticket. The app-local `.gitignore` excludes `node_modules/`, `dist/`, `src-tauri/target/`, and `src-tauri/gen/`.

Tauri bundle configuration has `bundle.active` set to `false`. The default capability has an empty `permissions` array. The Rust app has one existing command path for `engine.cli_help_smoke`; PKG-T002 does not expand it.

## Ticket-Specific Context

PKG-T002 should create a packaging inventory and generated-output exclusion policy. It may parse existing JSON files and inspect repo-local manifests. It must not change dependencies, app code, Tauri config/capabilities, lockfiles, bridge code, sidecar/process behavior, generated outputs, or M7 posture.

Ready for planner: YES
