# M8R-T003 Bridge Smoke Visibility Audit

Date: 2026-07-05
Ticket: M8R-T003

## Verdict

Bridge smoke visibility verdict: `PASS_SOURCE_VISIBLE_EXISTING_BRIDGE_ONLY`

The existing UI exposes a bridge-smoke section labelled `engine.cli_help_smoke` with a button labelled `Run smoke`. The source invokes exactly the existing Tauri command `run_engine_cli_help_smoke`.

## UI Location

Source path:

```text
apps/nullforge-desktop/src/App.tsx
```

Relevant source evidence:

```text
<section className="bridge-smoke" aria-labelledby="bridge-smoke-title">
<h2 id="bridge-smoke-title">engine.cli_help_smoke</h2>
<button type="button" onClick={runBridgeSmoke} disabled={isRunning}>
  {isRunning ? "Running" : "Run smoke"}
```

The bridge section appears after the M2 DatasetCapabilityMap section and before the final Boundaries section.

## Bridge Invocation

Source path:

```text
apps/nullforge-desktop/src/App.tsx
```

Relevant source evidence:

```text
import { invoke } from "@tauri-apps/api/core";
setResult(await invoke<BridgeSmokeResponse>("run_engine_cli_help_smoke"));
```

Rust handler path:

```text
apps/nullforge-desktop/src-tauri/src/main.rs
```

Relevant source evidence:

```text
const COMMAND_ID: &str = "engine.cli_help_smoke";
fn run_engine_cli_help_smoke() -> BridgeResponse
.invoke_handler(tauri::generate_handler![run_engine_cli_help_smoke])
```

## Runtime Boundary

The bridge command attempts only the fixed dev-venv CLI help smoke:

```text
.venv-qa-t005\Scripts\python.exe -m research_core.cli --help
```

It returns bounded stdout/stderr excerpts, status, warnings, and errors. It returns no artifacts.

## Bridge Status Classification

```text
Bridge smoke status: visible by source and wired to the existing Tauri command.
Bridge command surface: exactly one existing command, engine.cli_help_smoke.
Runtime click proof: not captured in M8R-T003.
Engine workflow proof: not claimed.
```

## Permission/Config Boundary

`apps/nullforge-desktop/src-tauri/capabilities/default.json` contains:

```json
"permissions": []
```

M8R-T003 made no permission, capability, Tauri config, bridge, sidecar, process, or workspace/filesystem expansion.
