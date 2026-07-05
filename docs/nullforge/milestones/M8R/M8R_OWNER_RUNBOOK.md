# M8R Owner Runbook

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## Bottom Line

There is no packaged NullForge executable or installer proven by M8R.

What exists today is a dev-only Tauri desktop app that can be launched from the repo with existing app-local commands:

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

M8R observed `nullforge-desktop.exe` start during `tauri dev`. This proves dev app launch at process level, not packaged release readiness.

## Branch and Repo

Use:

```text
Repo: C:\Users\Filip\Desktop\Repos\research-core
Branch: task/M8R-owner-runnable-dev-trial-readiness
```

From PowerShell:

```powershell
cd C:\Users\Filip\Desktop\Repos\research-core
git switch task/M8R-owner-runnable-dev-trial-readiness
git status --short --untracked-files=all
```

Expected status before trying the app:

```text
clean, or only ignored build outputs from prior local runs
```

## Manual Run Path

From the repo root:

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

The first command checks the React/Vite frontend build. The second command starts the Tauri dev app.

## Optional Helper

A dev-only helper is available:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -HelpOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -BuildOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -Launch
```

The helper does not install dependencies, modify persistent environment variables, change Tauri permissions/config/capabilities, expand bridge commands, run real ResearchCore workflows, touch ES.zip/private/raw data, or create release artifacts. It only checks local prerequisites and runs existing app-local commands.

## What to Expect

During launch, terminal output should include:

```text
VITE ready
Local: http://127.0.0.1:1420/
Running `target\debug\nullforge-desktop.exe`
```

Expected process/window:

```text
Process: nullforge-desktop.exe
Window title: NullForge
```

Close the app window or press `Ctrl+C` in the terminal when finished.

## What the App Should Show

The app should open to:

```text
NullForge integrated MVP flow proof
```

Look for these sections:

```text
M7 proof / Synthetic MVP integration flow
M5 proof / EvidenceCard synthetic fixture
M4 proof / Visual Replay render state
M3 proof / Logic Factory compiler path
M2 proof / DatasetCapabilityMap
engine.cli_help_smoke
Boundaries
```

The M7 viewer is static and read-only. It links the accepted synthetic M2-M5 proof slices and M7 traceability/status. It does not run a real workflow.

## Bridge Smoke Check

Scroll to:

```text
engine.cli_help_smoke
```

Click:

```text
Run smoke
```

Possible outcomes:

```text
OK: the fixed local dev venv and research_core.cli help path are available.
BLOCKED: .venv-qa-t005 or research_core.cli is unavailable.
ERROR: the command failed.
TIMEOUT: the command exceeded its bounded timeout.
```

Any result is useful owner-trial evidence. Do not repair the venv, install dependencies, or change code as part of this runbook unless a later scoped milestone authorizes it.

## Success Means

Success for M8R owner dev trial means:

- the dev app launches locally;
- the M7 static integrated flow viewer is visible;
- the owner can inspect the static M2-M7 proof flow;
- the `engine.cli_help_smoke` button is visible;
- the owner can record the bridge-smoke outcome.

## Failure Means

Failure does not automatically mean the product is invalid. Record the exact blocker:

- command not found;
- build failure;
- Tauri compile failure;
- app window never appears;
- app crashes;
- M7 section missing;
- bridge button missing;
- bridge returns `BLOCKED`, `ERROR`, or `TIMEOUT`.

Send back the command, full error text or screenshot, branch, commit, and whether the app window appeared.

## What This Does Not Prove

This runbook does not prove:

- packaged executable availability;
- installer, signing, updater, release, or distribution readiness;
- owner validation completion;
- product validation;
- private alpha readiness;
- real ResearchCore Engine workflow execution;
- real dataset import;
- ES.zip/private/raw data handling;
- AI/model activation;
- broker/live behavior;
- market edge, trading validity, or financial advice.
