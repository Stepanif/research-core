# App And Engine Packaging Inventory

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T002
Status: Drafted for M6 audit

## Inventory Boundary

This inventory is read-only. It records current repo-local packaging-relevant files and does not change package manifests, dependencies, lockfiles, Tauri configuration, capabilities, bridge code, sidecar/process behavior, generated outputs, or M7/MVP scope.

## App-Local Desktop Surface

| Item | Current State | Packaging Meaning |
|---|---|---|
| App root | `apps/nullforge-desktop/` | App-local desktop shell only. |
| Root Node package | absent | No root `package.json` package surface was found. |
| Root pnpm lockfile | absent | No root `pnpm-lock.yaml` package graph was found. |
| App package manifest | `apps/nullforge-desktop/package.json` | App-local scripts and dependencies only. |
| App pnpm lockfile | `apps/nullforge-desktop/pnpm-lock.yaml` | Existing app-local dependency graph; not changed by M6. |
| App pnpm workspace settings | `apps/nullforge-desktop/pnpm-workspace.yaml` | Allows only `esbuild` build scripts for prior Vite dependency installation. |
| Frontend output | `apps/nullforge-desktop/dist/` | Generated output; ignored and must not be committed. |
| Tauri target output | `apps/nullforge-desktop/src-tauri/target/` | Generated Rust/Tauri output; ignored and must not be committed. |
| Tauri generated schemas/output | `apps/nullforge-desktop/src-tauri/gen/` | Generated output; ignored and must not be committed. |

## App Scripts

From `apps/nullforge-desktop/package.json`:

| Script | Command | M6 Interpretation |
|---|---|---|
| `dev` | `vite --host 127.0.0.1` | Dev server script only; not packaging proof. |
| `build` | `tsc --noEmit && vite build` | Frontend build script from prior proof history; not run by PKG-T002. |
| `preview` | `vite preview --host 127.0.0.1` | Local preview script; not packaging proof. |
| `tauri` | `tauri` | Tauri CLI passthrough; packaging/build subcommands remain gated. |

## Dependency Surfaces

The current app-local dependency surfaces are:

- Node dependencies: `@tauri-apps/api`, `react`, `react-dom`.
- Node dev dependencies: `@tauri-apps/cli`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`, `typescript`, `vite`.
- Rust dependencies: `serde`, `tauri`.
- Rust build dependency: `tauri-build`.

M6 does not add, remove, update, install, or resolve dependencies. Any dependency/package-manager change is a stop condition.

## Tauri Packaging-Relevant State

From `apps/nullforge-desktop/src-tauri/tauri.conf.json`:

- product name: `NullForge`;
- version: `0.0.0`;
- identifier: `local.nullforge.desktop`;
- frontend dist: `../dist`;
- bundle state: `bundle.active` is `false`.

From `apps/nullforge-desktop/src-tauri/capabilities/default.json`:

- capability identifier: `default`;
- windows: `main`;
- permissions: empty array.

M6 must not expand Tauri config, bundle settings, capabilities, or permissions.

## Bridge And Engine Surface

The existing Rust entrypoint has exactly one M1 bridge-smoke command path: `engine.cli_help_smoke`. It uses a fixed `.venv-qa-t005` Python path and fixed `python -m research_core.cli --help` arguments. It returns bounded excerpts and an empty artifacts array.

M6 does not add bridge commands, structured engine operations, sidecar behavior, workspace access, dataset import, AI/model behavior, broker/live behavior, or financial advice behavior.

## Inventory Conclusion

The repo can support a bounded packaging-readiness discussion for the current local desktop shell, but this inventory does not prove installer correctness, signing/updater readiness, packaged sidecar behavior, clean-machine installation, public release readiness, product validation, or M7/MVP integration.
