# M8R Owner Trial Checklist

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## Setup

```text
Repo path: C:\Users\Filip\Desktop\Repos\research-core
Branch: task/M8R-owner-runnable-dev-trial-readiness
```

## Checklist

| Step | Owner observation |
| --- | --- |
| Confirm branch is `task/M8R-owner-runnable-dev-trial-readiness`. | |
| Run `git status --short --untracked-files=all`. | |
| Run `pnpm --dir apps/nullforge-desktop build`. | PASS / FAIL |
| Run `pnpm --dir apps/nullforge-desktop tauri dev`. | PASS / FAIL |
| Confirm a `NullForge` desktop window appears. | YES / NO |
| Confirm top heading says `NullForge integrated MVP flow proof`. | YES / NO |
| Confirm `M7 proof / Synthetic MVP integration flow` is visible. | YES / NO |
| Confirm M2/M3/M4/M5/M7 static steps are visible. | YES / NO |
| Confirm `Not proven by M7` and `No new authority` boundaries are visible. | YES / NO |
| Scroll to `engine.cli_help_smoke`. | YES / NO |
| Click `Run smoke`. | PASS / BLOCKED / ERROR / TIMEOUT / NOT RUN |
| Record returned bridge status and any stdout/stderr/errors. | |
| Close the app or press `Ctrl+C`. | DONE |

## Send Back

Send back:

```text
Branch:
Commit:
Build command result:
Tauri dev launch result:
Did the NullForge window appear:
Was the M7 static flow visible:
Was engine.cli_help_smoke visible:
Bridge smoke result:
Any error text:
Screenshots, if convenient:
```

## Boundary Reminder

Do not treat this as M9/private alpha, release testing, product validation, financial advice validation, real engine workflow proof, or private-data proof. This is only a dev-run owner observation checklist.
