# M8R-T002 Findings

Date: 2026-07-05
Ticket: M8R-T002

## Blocking Findings

None.

## Non-Blocking Findings

1. Launch evidence is process-level only.
   - `nullforge-desktop.exe` was observed under `apps\nullforge-desktop\src-tauri\target\debug`.
   - No screenshot or UI click proof was captured.

2. Forced cleanup causes terminal error-like exit codes.
   - Tauri reported `exit code: 0xffffffff`.
   - pnpm reported lifecycle exit `4294967295`.
   - These occurred after the smoke deliberately stopped the observed process.

3. The smoke wrapper had a descendant-enumeration warning.
   - Warning: `Cannot overwrite variable PID because it is read-only or constant.`
   - Impact: non-blocking; observed app and parent process were stopped, and follow-up checks found no remaining `nullforge-desktop` process.

4. Generated outputs exist but are ignored.
   - `apps/nullforge-desktop/dist`
   - `apps/nullforge-desktop/src-tauri/target`
   - Impact: non-blocking; git status remained clean.
