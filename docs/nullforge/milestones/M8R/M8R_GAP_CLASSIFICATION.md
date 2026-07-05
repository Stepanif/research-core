# M8R Gap Classification

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## Classification Summary

M8R classifies the current local state as:

```text
RUNNABLE_WITH_DEV_COMMANDS
STATIC_ONLY for the M7 viewer
BRIDGE_SMOKE_AVAILABLE by source and existing command wiring
NO_PACKAGED_EXECUTABLE
M9_NOT_READY
```

The dev app is owner-runnable from the local repo with existing commands. It is not a packaged executable, installer, private alpha, release candidate, or product-validation proof.

## Evidence Table

| Classification | M8R result | Evidence |
| --- | --- | --- |
| `RUNNABLE_NOW` | Partial | Runnable now only as a local dev app from repo commands; no packaged executable is proven. |
| `RUNNABLE_WITH_DEV_COMMANDS` | Yes | `pnpm --dir apps/nullforge-desktop build` passed; bounded `tauri dev` smoke observed `nullforge-desktop.exe`. |
| `RUNNABLE_BUT_NOT_OWNER_CLEAR` | Previously yes; repaired by M8R | M8 was protocol/docs-only for the owner. M8R adds runbook, checklist, and optional helper. |
| `BUILD_PASSES_LAUNCH_BLOCKED` | No | Build passed and process-level launch was observed. |
| `STATIC_ONLY` | Yes for M7 viewer | M7 integrated flow is a static read-only UI display. |
| `BRIDGE_SMOKE_AVAILABLE` | Yes by source | `engine.cli_help_smoke` section and `Run smoke` button invoke existing `run_engine_cli_help_smoke`. |
| `BRIDGE_SMOKE_BLOCKED` | Not observed in M8R | Owner click result is pending; bridge may block if `.venv-qa-t005` or `research_core.cli` is unavailable. |
| `NO_PACKAGED_EXECUTABLE` | Yes | `tauri.conf.json` has `bundle.active: false`; no installer/release package is produced. |
| `MISSING_OWNER_RUNBOOK` | Repaired | M8R adds `M8R_OWNER_RUNBOOK.md` and `M8R_OWNER_TRIAL_CHECKLIST.md`. |
| `NEEDS_M8S_REPAIR` | Not required for dev trial | M8S is recommended only if the owner cannot run the dev app or requires packaged/screenshot/click automation. |
| `M9_NOT_READY` | Yes | M9/private alpha remains paused and unauthorized. |

## Runnability Boundary

The current state supports a bounded owner dev trial:

```text
build the app
launch the Tauri dev shell
inspect the static M7 flow viewer
click the existing bridge-smoke button
send observations back
```

The current state does not support:

```text
packaged executable distribution
installer/signing/updater
private alpha
public release
product validation
market-edge/trading-validity/financial-advice claims
real ResearchCore Engine workflow proof
real dataset import
```
