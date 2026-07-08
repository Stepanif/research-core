# Unsigned Local Build Spike Command Plan

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T003
Status: Drafted for M6 audit

## Purpose

This document defines a cautious command plan for a future local unsigned build/readiness spike. It is not command execution evidence. PKG-T003 did not run build, package, installer, Tauri build, signing, updater, dependency, bridge, sidecar, release, or M7 commands.

## Command Plan Layers

| Layer | Candidate Command | Gate |
|---|---|---|
| Repo state | `git status --short --untracked-files=all` | Must be clean except for the active ticket before any command. |
| Diff hygiene | `git diff --name-only`; `git diff --check` | Must show only allowed docs/evidence paths. |
| JSON/config read | parse `apps/nullforge-desktop/package.json`, `src-tauri/tauri.conf.json`, and `capabilities/default.json` | Read-only; stop if parsing fails. |
| Frontend build readiness | `pnpm --dir apps/nullforge-desktop build` | Run only if dependencies are already present and no install/update is required. Generated `dist/` must remain ignored and uncommitted. |
| Tauri command help | `pnpm --dir apps/nullforge-desktop tauri --help` | Read-only help may be used only if it does not install, mutate, or create package output. |
| Tauri build/package | no default command authorized by this plan | Stop unless a later ticket explicitly authorizes exact local unsigned bounds and output handling. |
| Installer/signing/updater | no command authorized | Stop. These are not M6 proof. |

## Stop Before Running A Candidate Command

Stop if the command would:

- install, update, remove, or resolve dependencies;
- modify package manifests or lockfiles;
- modify Tauri config, permissions, capabilities, bundle state, signing, updater, or identifiers;
- create installer artifacts or release packages;
- require secrets, certificates, signing keys, accounts, publishing, or network release steps;
- expand bridge commands, sidecar/process behavior, workspace access, or engine operation scope;
- touch private/raw data, ES.zip, or ES-derived fixtures;
- create generated outputs that are not ignored or cannot be removed before commit;
- start M7/MVP integration.

## Evidence Handling

If a future allowed command runs, record:

- exact command;
- working directory;
- result code;
- generated paths observed;
- cleanup or ignore proof;
- limitations and non-claims.

Generated outputs must not be staged or committed.

## Non-Proof

This command plan does not prove public release readiness, installer correctness, signing/updater readiness, packaged Python sidecar behavior, clean-machine installability, product validation, or M7/MVP integration.
