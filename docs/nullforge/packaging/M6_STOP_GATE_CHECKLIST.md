# M6 Stop-Gate Checklist

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T003
Status: Drafted for M6 audit

## Use

Apply this checklist before any M6 packaging-readiness command or commit. If any answer is YES, stop and return HOLD unless the current ticket explicitly authorizes the action and its output handling.

## Stop Questions

| Question | Required Action |
|---|---|
| Would this change dependencies, package manifests, lockfiles, or package-manager state? | Stop. |
| Would this modify Tauri config, capabilities, permissions, bundle state, identifiers, signing, or updater settings? | Stop. |
| Would this add or change bridge commands, command arguments, workspace access, or engine operation scope? | Stop. |
| Would this add or change sidecar/process packaging behavior? | Stop. |
| Would this generate installer, signing, updater, release, publishing, tag, merge, or push artifacts? | Stop. |
| Would generated build/package output be staged or committed? | Stop. |
| Would this touch private/raw data, ES.zip, or ES-derived fixtures? | Stop. |
| Would this activate AI/model behavior, broker/live behavior, telemetry, auth, billing, or cloud behavior? | Stop. |
| Would this start M7 or MVP integration? | Stop. |
| Would this create a public, marketing, financial advice, trading, legal, product-readiness, or release-readiness claim? | Stop. |

## Commit Checklist

Before every M6 commit:

```text
git status --short --untracked-files=all
git diff --name-only
git diff --check
```

Also run the forbidden-path diff scan for app/package/Tauri/engine/schema/test/fixture/CI/dependency/generated-reference paths. Commit only docs/plans/reports/audits and accepted M6 source-of-truth docs.

## M7 Status

M7 remains paused until M6 audit PASS is accepted by a later human gate.
