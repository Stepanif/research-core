# M8R-T001 Context Bundle

Date: 2026-07-05
Ticket: M8R-T001
Type: current runnability inventory and source-of-truth drift audit

## Starting State

Repo path: `C:\Users\Filip\Desktop\Repos\research-core`

Expected branch before M8R branch creation: `task/M8-owner-validation-protocol`

Verified starting head before M8R branch creation:

```text
6bd1dc3 docs(nullforge): close M8 owner validation protocol
```

M8R integration branch created from that head:

```text
task/M8R-owner-runnable-dev-trial-readiness
```

Preflight status before branch creation was clean:

```text
git status --short --untracked-files=all
git diff --name-only
git diff --check
```

All three checks returned no tracked or untracked changes and no whitespace errors.

## M8 Source Carryforward

The source-of-truth docs record:

```text
M8_OWNER_VALIDATION_PROTOCOL_READY_HUMAN_TRIAL_PENDING
OWNER_VALIDATION_RESULTS_NOT_RECORDED
M9_PRIVATE_ALPHA_PAUSED
PRIVATE_ALPHA_NOT_AUTHORIZED
```

The MB-T010 audit report records `Verdict: PASS`. M8 is protocol-ready only; it does not record completed owner validation, product validation, private alpha readiness, release readiness, real engine proof, real data import, market edge, trading validity, or financial-advice claims.

## App Inventory Targets

M8R-T001 inspected these app-local files:

```text
apps/nullforge-desktop/package.json
apps/nullforge-desktop/src/App.tsx
apps/nullforge-desktop/src/styles.css
apps/nullforge-desktop/src-tauri/tauri.conf.json
apps/nullforge-desktop/src-tauri/capabilities/default.json
apps/nullforge-desktop/src-tauri/src/main.rs
apps/nullforge-desktop/src-tauri/Cargo.toml
```

## Key Source Observations

- `apps/nullforge-desktop/package.json` defines existing commands: `dev`, `build`, `preview`, and `tauri`.
- `apps/nullforge-desktop/src/App.tsx` imports `invoke` from `@tauri-apps/api/core`.
- `apps/nullforge-desktop/src/App.tsx` contains a static M7 section labelled `M7 Narrow MVP Integration`.
- `apps/nullforge-desktop/src/App.tsx` exposes a visible `engine.cli_help_smoke` section and button that calls `run_engine_cli_help_smoke`.
- `apps/nullforge-desktop/src-tauri/src/main.rs` implements exactly one Tauri command handler: `run_engine_cli_help_smoke`.
- `apps/nullforge-desktop/src-tauri/capabilities/default.json` has an empty `permissions` array.
- `apps/nullforge-desktop/src-tauri/tauri.conf.json` has `bundle.active` set to `false`; no packaged executable is claimed by this inventory.

## Scope Boundary

M8R-T001 did not edit application source, Tauri config, dependencies, bridge code, engine code, schemas, CI, installer, signing, updater, private data, ES.zip, generated build outputs, or release artifacts.
