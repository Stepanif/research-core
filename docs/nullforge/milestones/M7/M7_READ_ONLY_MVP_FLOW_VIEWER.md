# M7 Read-Only MVP Flow Viewer

Date: 2026-07-04
Ticket: WB-T006
Milestone: M7 Narrow MVP Integration
Status: Desktop viewer source note

## Scope

WB-T006 updates the existing app-local frontend proof surface:

```text
apps/nullforge-desktop/src/App.tsx
apps/nullforge-desktop/src/styles.css
```

## Viewer Behavior

The viewer adds a static M7 section that displays:

- M2 DatasetCapabilityMap reference.
- M3 LogicCard/dry-run TestPlan reference.
- M4 Visual Replay reference.
- M5 EvidenceCard reference.
- M7 trace manifest and traceability receipt references.
- M8 paused status.

## Runtime Boundary

The M7 section uses hardcoded static constants only. It does not read fixture files at runtime, call the bridge, request Tauri permissions, expand workspace/filesystem access, add dependencies, add sidecar/process behavior, or run ResearchCore Engine behavior.

The existing DA-T004 `engine.cli_help_smoke` button remains the only bridge-command surface in the app.

## Non-Claims

The viewer is not owner validation, real evidence, a real backtest, market edge, trading validity, financial advice, release readiness, private alpha readiness, or M8 authorization.
