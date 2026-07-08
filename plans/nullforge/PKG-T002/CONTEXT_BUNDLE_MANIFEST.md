# PKG-T002 Context Bundle Manifest

Date: 2026-07-01
Ticket: PKG-T002

## Repo Sources

| Source | Use |
|---|---|
| docs/nullforge/CURRENT_STATUS.md | Current accepted state and M6/M7 gates. |
| docs/nullforge/SOURCE_INDEX.md | Source navigation and app inventory links. |
| docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md | M6 boundary from PKG-T001. |
| apps/nullforge-desktop/package.json | App-local scripts and dependencies inventory. |
| apps/nullforge-desktop/.gitignore | Generated-output exclusion inventory. |
| apps/nullforge-desktop/pnpm-workspace.yaml | App-local build-script approval scope. |
| apps/nullforge-desktop/vite.config.ts | Vite output/watch behavior inventory. |
| apps/nullforge-desktop/src-tauri/Cargo.toml | Rust/Tauri dependency inventory. |
| apps/nullforge-desktop/src-tauri/tauri.conf.json | Tauri build/bundle config inventory. |
| apps/nullforge-desktop/src-tauri/capabilities/default.json | Tauri permission inventory. |
| apps/nullforge-desktop/src-tauri/src/main.rs | Existing bridge/process behavior inventory. |

## Package Sources

| Source | Use |
|---|---|
| MILESTONE/MILESTONE_BRIEF.md | M6 proof and non-proof shape. |
| MILESTONE/TICKET_QUEUE.md | Serial order. |
| BOUNDARY_CHECKLIST.md | Stop rules. |
| MILESTONE/M6_ACCEPTANCE.md | Acceptance constraints. |
| MILESTONE/HUMAN_GATE_TRIGGERS.md | Gate triggers. |

## Exclusions

No build, package, install, Tauri build, installer, signing, updater, dependency mutation, generated-output creation, bridge expansion, sidecar expansion, private data, ES.zip, or M7 work was performed.
