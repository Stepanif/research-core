# M8S Evidence Matrix

Date: 2026-07-06

| Evidence | Status | Notes |
| --- | --- | --- |
| Local M8R preflight | PASS | Branch, head, status docs, and MB-T011 PASS confirmed. |
| App-local UI source change | PASS | App.tsx and styles.css only. |
| Non-white default background | PASS | Default --app-bg #111816. |
| Theme selector | PASS | React state, CSS variables, localStorage only. |
| Evidence Operating System layout | PASS | Context rail, proof receipts, evidence lane, owner trial queue, bridge smoke, boundaries. |
| Guided placeholders | PASS | Not implemented / Placeholder only / Blocked by data capability / No packaged executable surfaces. |
| Build proof | PASS | pnpm --dir apps/nullforge-desktop build. |
| Dev URL proof | PASS | http://127.0.0.1:1420 returned HTTP 200. |
| Screenshot visual proof | Evidence pending | Browser backend unavailable; see VISUAL_PROOF_NOT_CAPTURED.md. |
| Packaged executable | No packaged executable | Not in scope. |

## Bounded Tauri Dev Check Addendum

After the initial build and Vite localhost proof, Codex also ran a bounded `pnpm --dir apps/nullforge-desktop tauri dev` check. The command timed out because the dev process stayed alive, but `nullforge-desktop.exe` was observed as process ID 24816 and the local dev server was listening on port 1420. Codex then stopped the confirmed app and Vite processes. This is process-level launch evidence only; it is not screenshot proof, packaged executable proof, installer proof, or owner validation.
