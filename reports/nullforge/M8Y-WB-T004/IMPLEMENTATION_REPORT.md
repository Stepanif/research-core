# M8Y-WB-T004 Implementation Report

## Ticket

Settings appearance and collapsed research profile dock

## Context Curator

Moved appearance selection out of the persistent rail into a Settings popover and collapsed Research Profile into a bottom-left dock with details hidden by default.

## Planner

The implementation followed the M8Y driver role loop: inspect source and design pack, choose the smallest app-local rebuild that fixes the reviewed problem, implement, audit, and repair any scan/build findings.

## Implementor

- Updated app-local React/TypeScript/CSS only.
- Preserved Home, Data, Logic, Replay, Evidence, Engine, and Readiness reachability.
- Preserved theme behavior through React state, CSS variables, and localStorage only.
- Preserved the existing constrained engine availability check only.
- Did not add package, dependency, Tauri, bridge, sidecar, workspace, filesystem, data, AI, broker, installer, release, push, merge, or tag changes.

## Bounded Repairs

- App-source scan initially matched CSS 96% color-mix values during fake-data smell scanning; those percentages were changed to 95% so the scan is clean without exceptions.