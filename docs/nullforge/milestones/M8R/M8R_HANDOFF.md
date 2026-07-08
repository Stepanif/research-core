# M8R Handoff

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## State

```text
M8R_OWNER_RUNNABILITY_AUDIT_PASS_READY_FOR_OWNER_DEV_TRIAL
```

## Summary

M8R answered the owner-runnability gap exposed after M8 protocol closeout. The local repo contains a dev-only Tauri desktop app that can be built and launched with existing app-local commands. M8R added a runbook, checklist, optional helper script, gap classification, and closeout record so Filip can run the owner dev trial without asking for the launch path again.

## Runnability Verdict

```text
Can Filip run any NullForge app today? Yes, as a local dev app.
How? Use pnpm build and Tauri dev commands from the repo.
Executable/package status? No packaged executable or installer is proven.
What does it show? Static M7 integrated MVP flow viewer plus existing engine.cli_help_smoke bridge section.
What does it prove? Dev app build/launch path and source-visible M7/bridge surfaces.
What does it not prove? Product validation, owner-validation result completion, real engine workflow, release readiness, private alpha, market edge, trading validity, or financial advice.
```

## Owner Run Path

```powershell
cd C:\Users\Filip\Desktop\Repos\research-core
git switch task/M8R-owner-runnable-dev-trial-readiness
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

Optional helper:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -HelpOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -BuildOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -Launch
```

## Evidence

| Evidence | Result |
| --- | --- |
| M8R-T001 inventory | Desktop app, M7 static viewer, and existing bridge smoke source identified. |
| M8R-T002 smoke | Frontend build passed; Tauri CLI present; `nullforge-desktop.exe` observed during bounded `tauri dev`. |
| M8R-T003 UX audit | M7 viewer and bridge-smoke button are visible by source in app page flow. |
| M8R-T004 runbook/helper | Owner runbook, checklist, and optional helper added. |
| M8R-T005 gap classification | Recommended `M8R_PASS_READY_FOR_OWNER_DEV_TRIAL`. |
| MB-T011 closeout | M8R source-of-truth update and return package boundary. |

## Next Action

Filip should run the owner dev trial using:

```text
docs/nullforge/milestones/M8R/M8R_OWNER_RUNBOOK.md
docs/nullforge/milestones/M8R/M8R_OWNER_TRIAL_CHECKLIST.md
```

If the dev app fails to run from that path, use a future bounded M8S repair package. Do not start M8S or M9 inside M8R.

## Continuing Gates

```text
OWNER_VALIDATION_RESULTS_NOT_RECORDED
M9_PRIVATE_ALPHA_PAUSED
PRIVATE_ALPHA_NOT_AUTHORIZED
NO_PACKAGED_EXECUTABLE
NO_RELEASE_INSTALLER_SIGNING_UPDATER
```
