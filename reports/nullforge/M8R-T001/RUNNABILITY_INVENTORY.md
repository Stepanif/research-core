# M8R-T001 Runnability Inventory

Date: 2026-07-05
Ticket: M8R-T001

## Verdict

Inventory verdict: `PASS`

The local repo contains a development-only NullForge desktop app under `apps/nullforge-desktop`. The app has existing dev/build/Tauri commands, a static M7 narrow MVP flow viewer in `App.tsx`, and one existing bridge smoke command surface, `engine.cli_help_smoke`. No packaged executable is established by this inventory.

## Local Repo State

```text
Branch: task/M8R-owner-runnable-dev-trial-readiness
Base branch/source: task/M8-owner-validation-protocol @ 6bd1dc3 docs(nullforge): close M8 owner validation protocol
Working tree before M8R docs: clean
```

## Existing App Files

```text
apps/nullforge-desktop/index.html
apps/nullforge-desktop/package.json
apps/nullforge-desktop/pnpm-lock.yaml
apps/nullforge-desktop/tsconfig.json
apps/nullforge-desktop/vite.config.ts
apps/nullforge-desktop/src/main.tsx
apps/nullforge-desktop/src/App.tsx
apps/nullforge-desktop/src/styles.css
apps/nullforge-desktop/src-tauri/tauri.conf.json
apps/nullforge-desktop/src-tauri/Cargo.toml
apps/nullforge-desktop/src-tauri/Cargo.lock
apps/nullforge-desktop/src-tauri/build.rs
apps/nullforge-desktop/src-tauri/src/main.rs
apps/nullforge-desktop/src-tauri/capabilities/default.json
```

## Existing Commands

`apps/nullforge-desktop/package.json` defines:

```json
{
  "dev": "vite --host 127.0.0.1",
  "build": "tsc --noEmit && vite build",
  "preview": "vite preview --host 127.0.0.1",
  "tauri": "tauri"
}
```

Relevant owner/dev commands are therefore:

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri --version
pnpm --dir apps/nullforge-desktop tauri dev
```

M8R-T001 only inventoried these commands. M8R-T002 records build and launch results.

## M7 Static Viewer Location

The static M7 viewer is implemented in:

```text
apps/nullforge-desktop/src/App.tsx
```

Source evidence:

```text
M7 Narrow MVP Integration
Static read-only sequence linking accepted M2 through M5 proof slices with M7 traceability and M8 hold status visible.
```

The section references:

```text
M2 DatasetCapabilityMap
M3 LogicCard and dry-run TestPlan
M4 Visual Replay
M5 EvidenceCard
M7 trace manifest and no-claim receipt
```

Inventory classification: `STATIC_ONLY` for the M7 viewer. It is user-visible source code in the desktop app, but it does not read repo files at runtime, run ResearchCore Engine workflows, import datasets, or validate product behavior.

## Bridge Smoke Location

The existing bridge smoke UI is implemented in:

```text
apps/nullforge-desktop/src/App.tsx
```

The existing Tauri command implementation is:

```text
apps/nullforge-desktop/src-tauri/src/main.rs
```

Source evidence:

```text
command_id: engine.cli_help_smoke
run_engine_cli_help_smoke
```

The Rust command attempts a fixed dev-venv smoke:

```text
.venv-qa-t005\Scripts\python.exe -m research_core.cli --help
```

Inventory classification: `BRIDGE_SMOKE_AVAILABLE_BY_SOURCE`. M8R-T002/M8R-T003 record runtime launch and owner-visible path details.

## Tauri Permission and Bundle Surface

`apps/nullforge-desktop/src-tauri/capabilities/default.json` has:

```json
"permissions": []
```

`apps/nullforge-desktop/src-tauri/tauri.conf.json` has:

```json
"bundle": {
  "active": false
}
```

Inventory classification: no Tauri permission expansion and no package/bundle executable established by M8R-T001.

## Non-Claims

This inventory does not prove:

- packaged executable availability;
- successful local build;
- successful Tauri dev launch;
- visible GUI screenshot proof;
- bridge button click success;
- real ResearchCore Engine execution;
- real dataset import;
- owner validation completion;
- product validation;
- private alpha readiness;
- release readiness;
- market edge, trading validity, or financial advice.
