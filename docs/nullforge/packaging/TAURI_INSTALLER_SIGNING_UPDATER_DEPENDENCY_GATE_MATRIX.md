# Tauri, Installer, Signing, Updater, And Dependency Gate Matrix

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T004
Status: Drafted for M6 audit

## Purpose

This matrix records the M6 gate posture for dependencies, Tauri permissions/configuration, installer generation, signing, updater behavior, and release claims. It is a no-change decision record for M6 unless a future human gate explicitly authorizes a narrower action.

## Current State Snapshot

| Area | Current State | M6 Action |
|---|---|---|
| Root Node package | No root `package.json` found. | Do not create one. |
| Root pnpm lockfile | No root `pnpm-lock.yaml` found. | Do not create one. |
| App package manifest | Existing app-local manifest under `apps/nullforge-desktop/package.json`. | Do not change. |
| App lockfile | Existing app-local `pnpm-lock.yaml`. | Do not change. |
| Rust manifest/lock | Existing app-local `Cargo.toml` and `Cargo.lock`. | Do not change. |
| Tauri bundle | `bundle.active` is `false`. | Do not enable. |
| Tauri capabilities | Default capability has empty `permissions`. | Do not add permissions. |
| Signing/updater | No M6 signing/updater setup is authorized. | Stop before setup. |
| Installer/release | No M6 public release or installer claim is authorized. | Stop before claim or release action. |

## Gate Matrix

| Gate | PASS Condition | HOLD/STOP Condition | Required Record |
|---|---|---|---|
| Dependency gate | No manifests or lockfiles changed. | Any install, update, remove, resolution, or dependency edit is needed. | HOLD with exact dependency need. |
| Package-manager gate | Existing app-local state is only inspected. | Any package-manager command would mutate lockfiles, store state, scripts, or dependency graph. | HOLD with exact command and mutation risk. |
| Tauri config gate | `tauri.conf.json` is read-only and `bundle.active` remains false. | Any config, bundle, identifier, security, window, updater, or signing change is needed. | HOLD with exact config need. |
| Capability/permission gate | Capability permissions remain an empty array. | Any Tauri permission/capability expansion is needed. | HOLD with exact permission need. |
| Installer gate | No installer artifacts are generated or claimed. | `.msi`, `.exe`, `.msix`, updater bundle, or package artifact generation is needed. | HOLD with output path and command. |
| Signing gate | No signing keys, certificates, accounts, or signing config are touched. | Signing material or account setup is needed. | HOLD; do not inspect secrets. |
| Updater gate | No updater config, feed, endpoint, or release manifest is created. | Updater setup is needed. | HOLD with requested updater scope. |
| Generated-output gate | Generated outputs stay ignored/uncommitted. | Generated outputs appear staged or cannot be safely excluded. | HOLD until cleaned or excluded. |
| Bridge/sidecar gate | Existing `engine.cli_help_smoke` remains unchanged; no sidecar. | Bridge command or process/sidecar expansion is needed. | HOLD with exact expansion requested. |
| Public-claim gate | M6 remains a packaging spike, not release readiness. | Marketing, release, financial advice, trading, legal, product, or customer-install claims are needed. | HOLD; require human review. |
| M7 gate | M7 remains paused. | M7/MVP integration is requested. | HOLD; require later human authorization. |

## Non-Proof

This matrix does not prove installer correctness, signing readiness, updater readiness, public release readiness, clean-machine installation, packaged sidecar behavior, customer installability, product validation, or M7/MVP integration.
