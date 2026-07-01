# PKG-T003 Context Bundle Manifest

Date: 2026-07-01
Ticket: PKG-T003

## Repo Sources

| Source | Use |
|---|---|
| docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md | M6 stop rules and non-release posture. |
| docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md | Current app-local command and Tauri inventory. |
| docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md | Generated-output exclusion policy. |
| apps/nullforge-desktop/package.json | Existing app-local scripts. |
| apps/nullforge-desktop/src-tauri/tauri.conf.json | Bundle state and build config. |
| apps/nullforge-desktop/src-tauri/capabilities/default.json | Permission/capability state. |
| reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md | M5 human gate and M6 authorization carryforward. |

## Package Sources

| Source | Use |
|---|---|
| MILESTONE/MILESTONE_BRIEF.md | M6 proof shape. |
| MILESTONE/TICKET_QUEUE.md | Serial ticket order. |
| BOUNDARY_CHECKLIST.md | Stop rules. |
| MILESTONE/M6_ACCEPTANCE.md | Implementation acceptance constraints. |
| MILESTONE/HUMAN_GATE_TRIGGERS.md | Human gate triggers. |

## Exclusions

PKG-T003 did not run build, package, installer, Tauri build, signing, updater, dependency, bridge, sidecar, generated-output, release, private-data, ES.zip, AI/model, broker/live, or M7 commands.
