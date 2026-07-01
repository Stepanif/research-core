# Windows Packaging Boundary

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T001
Status: Drafted for M6 audit

## Boundary Statement

M6 is a bounded Windows packaging spike and readiness boundary. It may organize existing evidence, inventory the current local desktop shell, define command plans and stop gates, and prepare owner handoff material. It does not create a public release, an installer proof, a signing proof, an updater proof, or a clean-machine customer install proof.

## Authorized M6 Proof Shape

M6 may prove only that the repo has a documented packaging-readiness boundary for the current local NullForge desktop shell:

```text
packaging boundary
-> app/engine inventory
-> unsigned local build/readiness command plan
-> dependency, permission, installer, signing, updater, sidecar, and bridge gate matrix
-> generated-output exclusion policy
-> owner handoff/runbook
-> M6 closeout with M7 held
```

## Non-Release Claim Posture

M6 must not claim:

- public release readiness;
- installer correctness;
- signing, notarization, or updater readiness;
- packaged Python sidecar readiness;
- customer installability on another machine;
- product validation, user validation, or private alpha readiness;
- legal, trademark, data-license, market, trading, broker/live, or financial advice readiness.

## Threat Model

| Threat | Boundary Response |
|---|---|
| Dependency drift during packaging exploration | Stop before dependency or package-manager changes; record HOLD. |
| Tauri permission, capability, or config expansion | Stop before modifying Tauri config/capabilities/permissions. |
| Bridge or sidecar expansion hidden inside packaging work | Stop before any bridge command or sidecar/process expansion. |
| Installer/signing/updater work being treated as readiness proof | Stop before installer, signing, updater, release, publishing, tag, merge, or push work. |
| Generated build outputs accidentally committed | Keep generated outputs ignored/excluded; never stage or commit them. |
| Raw/private/ES-derived data entering package evidence | Do not touch private/raw data, ES.zip, or ES-derived fixtures. |
| Packaging spike being inflated into M7/MVP integration | M7/MVP integration remains paused until a later human gate. |
| Marketing or financial claims escaping from technical evidence | Use non-release and non-advice language only. |

## Stop Conditions

Stop and return HOLD before:

- dependency/package-manager changes;
- Tauri permission, capability, or config expansion;
- bridge command expansion;
- sidecar/process expansion;
- installer generation, signing, updater, public release, publish, merge, push, or tag work;
- generated build outputs being staged or committed;
- private/raw data, ES.zip, or ES-derived fixture use;
- AI/model activation;
- broker/live behavior;
- M7/MVP integration.

## M7 Status

M7 remains paused. M6 closeout may only request human acceptance of the M6 packaging spike and may not start MVP integration.
