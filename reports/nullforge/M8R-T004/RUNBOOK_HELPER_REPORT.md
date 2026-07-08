# M8R-T004 Runbook Helper Report

Date: 2026-07-05
Ticket: M8R-T004

## Verdict

Runbook/helper verdict: `PASS`

M8R-T004 adds an owner-run runbook, owner-trial checklist, and a dev-only helper script. The helper is optional and bounded to prerequisite checks plus existing app-local commands.

## Files Added

```text
docs/nullforge/milestones/M8R/M8R_OWNER_RUNBOOK.md
docs/nullforge/milestones/M8R/M8R_OWNER_TRIAL_CHECKLIST.md
scripts/nullforge/start_nullforge_dev.ps1
scripts/nullforge/README.md
```

## Owner Run Path

Manual path:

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

## Helper Scope Review

The helper:

- checks repo/app paths;
- checks that `pnpm` is available;
- reports the current git branch;
- runs `pnpm --dir apps/nullforge-desktop build`;
- runs `pnpm --dir apps/nullforge-desktop tauri dev` only when `-Launch` is supplied.

The helper does not:

- install dependencies;
- change persistent environment variables;
- switch branches;
- change Tauri config/capabilities/permissions;
- expand bridge commands;
- run real ResearchCore workflows;
- touch ES.zip/private/raw data;
- create installers, signing, updater, release, or distribution artifacts.

## Owner Clarity

The runbook distinguishes:

```text
No packaged executable is proven.
Only dev commands are proven.
The M7 viewer is static/read-only.
The bridge smoke is the existing engine.cli_help_smoke only.
```
