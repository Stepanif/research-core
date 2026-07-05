# M8R Next Milestone Recommendation

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## Recommendation

Recommended option:

```text
A. M8R_PASS_READY_FOR_OWNER_DEV_TRIAL
```

## Reason

M8R found and verified a real local dev run path:

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

Build passed. A bounded Tauri dev smoke observed `nullforge-desktop.exe`. The M7 static flow viewer and `engine.cli_help_smoke` button are visible by source. The owner now has a runbook, checklist, and optional helper script.

## Next Action

Filip should run the owner dev trial using:

```text
docs/nullforge/milestones/M8R/M8R_OWNER_RUNBOOK.md
docs/nullforge/milestones/M8R/M8R_OWNER_TRIAL_CHECKLIST.md
```

Then send back the observation block requested by the checklist.

## When to Use M8S Instead

Create a future M8S owner-runnable dev trial repair only if one of these happens:

- the owner cannot run the dev app from the M8R runbook;
- the owner requires screenshot-level proof before trial;
- the bridge button is missing or unusable;
- the app launch path is too fragile for owner trial;
- a packaged executable is explicitly authorized as a separate milestone.

M8S is not authorized by M8R and must not start inside this run.

## M9 Boundary

M9/private alpha remains paused. M8R does not authorize private alpha, release, installer/signing/updater, owner-validation result recording, product validation, market-edge claims, trading-validity claims, or financial-advice claims.
