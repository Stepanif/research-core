# M8R-T002 Build and Launch Smoke Report

Date: 2026-07-05
Ticket: M8R-T002

## Verdict

Build and launch smoke verdict: `PASS_PROCESS_LEVEL_DEV_APP_OBSERVED`

The existing `apps/nullforge-desktop` frontend build passed. The app-local Tauri CLI is present. A bounded `tauri dev` smoke compiled the Tauri app, started Vite on `127.0.0.1:1420`, and observed a `nullforge-desktop.exe` process under `apps\nullforge-desktop\src-tauri\target\debug`.

This is process-level dev launch evidence only. No screenshot-level UI proof and no bridge button-click proof were captured in M8R-T002.

## Commands Run

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri --version
pnpm --dir apps/nullforge-desktop tauri dev
```

The `tauri dev` command was run through a bounded PowerShell process wrapper that captured stdout/stderr, waited briefly for `nullforge-desktop.exe`, then stopped the observed app process and parent process.

## Build Result

```text
Command: pnpm --dir apps/nullforge-desktop build
Exit code: 0
Result: PASS
Summary:
  tsc --noEmit && vite build
  vite v7.3.5 building client environment for production
  31 modules transformed
  dist/index.html
  dist/assets/index-CUXFMdaI.css
  dist/assets/index-BJmlMfmv.js
  built in 628ms
```

Generated `dist/` output was produced by the build and is ignored by git.

## Tauri CLI Result

```text
Command: pnpm --dir apps/nullforge-desktop tauri --version
Exit code: 0
Result: PASS
Output: tauri-cli 2.11.2
```

## Bounded Tauri Dev Smoke Result

```text
Command: pnpm --dir apps/nullforge-desktop tauri dev
Result: PASS_PROCESS_OBSERVED_WITH_FORCED_CLEANUP
Log dir: C:\Users\Filip\AppData\Local\Temp\m8r_tauri_dev_20260705_010053
Parent PID: 11868
Observed app process: nullforge-desktop.exe
Observed app PID: 29928
Observed app path: C:\Users\Filip\Desktop\Repos\research-core\apps\nullforge-desktop\src-tauri\target\debug\nullforge-desktop.exe
Cleanup: stopped observed app PID 29928 and parent PID 11868
Follow-up process check: no remaining nullforge-desktop process
```

Relevant stdout/stderr excerpts:

```text
VITE v7.3.5 ready in 285 ms
Local: http://127.0.0.1:1420/
Running BeforeDevCommand (`pnpm dev`)
Running DevCommand (`cargo run --no-default-features --color always --`)
Finished `dev` profile [unoptimized + debuginfo] target(s) in 7.58s
Running `target\debug\nullforge-desktop.exe`
```

After controlled cleanup, the Tauri wrapper reported the app process did not exit successfully with `0xffffffff`, and pnpm reported lifecycle exit `4294967295`. This is recorded as a cleanup artifact because the process was deliberately stopped after observation.

## Cleanup Notes

The bounded wrapper emitted a non-blocking PowerShell warning while enumerating descendants:

```text
Cannot overwrite variable PID because it is read-only or constant.
```

Impact: non-blocking. The observed `nullforge-desktop.exe` process and parent pnpm process were stopped, and a follow-up process query found no remaining app-local `nullforge-desktop` process. A later process query found no remaining app-local dev-server/Tauri process other than the query process itself.

## Git Status After Smoke

```text
git status --short --untracked-files=all
```

Result: clean.

Generated build outputs exist under `apps/nullforge-desktop/dist` and `apps/nullforge-desktop/src-tauri/target`, but they are ignored and were not staged or committed.

## Non-Claims

This smoke does not prove:

- packaged executable or installer availability;
- release build, signing, updater, or distribution readiness;
- visual screenshot correctness;
- bridge button-click success;
- owner validation completion;
- product validation;
- private alpha readiness;
- real ResearchCore Engine workflow execution;
- ES.zip/private/raw data handling;
- market edge, trading validity, or financial advice.
