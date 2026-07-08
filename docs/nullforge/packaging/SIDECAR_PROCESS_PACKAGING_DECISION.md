# Sidecar And Process Packaging Decision

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T005
Status: Drafted for M6 audit

## Decision

M6 does not package a Python sidecar, add a sidecar, expand process behavior, or promote the existing dev-only bridge smoke into packaged runtime behavior.

## Current Process Boundary

The current app-local Rust code contains one fixed process invocation path for the temporary `engine.cli_help_smoke` bridge smoke. That path:

- resolves `.venv-qa-t005\Scripts\python.exe` from the repo-local development root;
- runs fixed arguments: `-m research_core.cli --help`;
- uses a timeout and bounded stdout/stderr excerpts;
- returns structured `OK`, `BLOCKED`, `ERROR`, or `TIMEOUT` response states;
- returns an empty artifacts array;
- does not accept arbitrary commands, paths, arguments, workspaces, datasets, or user-provided process configuration.

This is not packaged sidecar readiness. It is development-only bridge-smoke evidence from prior M1 work.

## M6 No-Expansion Boundary

M6 must not:

- add a sidecar configuration;
- package Python, `.venv-qa-t005`, ResearchCore Engine, or any runtime interpreter;
- add process supervisors, background workers, watchers, queues, daemons, services, installers, or updater-managed processes;
- add bridge commands or widen the existing command arguments;
- add workspace, filesystem, dataset, model, broker/live, telemetry, auth, billing, cloud, or network behavior;
- change Tauri config, capabilities, permissions, package manifests, dependencies, or lockfiles.

## Stop Conditions

Stop and return HOLD before any sidecar/process work that requires:

- adding `externalBin`, sidecar declarations, process spawn changes, shell plugins, or Tauri capability changes;
- packaging Python or bundled engine artifacts;
- changing the fixed `.venv-qa-t005` development boundary;
- adding workspace or file selection behavior;
- creating generated build/package outputs that cannot be safely excluded;
- making public release, installer, signing, updater, product, trading, financial advice, or legal claims;
- starting M7/MVP integration.

## Owner Interpretation

M6 can report that sidecar/process packaging remains a future gated decision. It cannot report that sidecar packaging is ready, tested, installable, signed, updater-compatible, or safe for public release.

## M7 Status

M7 remains paused until M6 audit PASS is accepted by a later human gate.
