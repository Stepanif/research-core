# PKG-T004 Context Bundle Manifest

Date: 2026-07-01
Ticket: PKG-T004

## Repo Sources

| Source | Use |
|---|---|
| docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md | Boundary and threat model. |
| docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md | Current dependency/Tauri state. |
| docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md | Generated-output policy. |
| docs/nullforge/packaging/UNSIGNED_LOCAL_BUILD_SPIKE_COMMAND_PLAN.md | Command-plan gates. |
| docs/nullforge/packaging/M6_STOP_GATE_CHECKLIST.md | Stop questions. |
| apps/nullforge-desktop/package.json | App-local dependency and script surface. |
| apps/nullforge-desktop/src-tauri/Cargo.toml | Rust dependency surface. |
| apps/nullforge-desktop/src-tauri/tauri.conf.json | Tauri bundle/config state. |
| apps/nullforge-desktop/src-tauri/capabilities/default.json | Permission/capability state. |

## Package Sources

| Source | Use |
|---|---|
| MILESTONE/MILESTONE_BRIEF.md | M6 non-proof boundary. |
| MILESTONE/TICKET_QUEUE.md | Ticket order. |
| BOUNDARY_CHECKLIST.md | Stop rules. |
| MILESTONE/M6_ACCEPTANCE.md | Acceptance constraints. |
| MILESTONE/HUMAN_GATE_TRIGGERS.md | Gate triggers. |

## Exclusions

No dependency, package-manager, Tauri config/capability/permission, installer, signing, updater, bridge, sidecar, generated-output, release, private-data, ES.zip, AI/model, broker/live, or M7 work was performed.
