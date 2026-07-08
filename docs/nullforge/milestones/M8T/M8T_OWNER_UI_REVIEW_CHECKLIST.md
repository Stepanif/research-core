# M8T Owner UI Review Checklist

Date: 2026-07-06

## Run Path

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

## Checklist

| Step | Owner observation |
| --- | --- |
| Confirm the app opens with a low-glare non-white background. |  |
| Confirm the left rail behaves like navigation, not scroll links. |  |
| Click Workbench Home and confirm the page shows feedback repair summary and page map. |  |
| Click Dataset Studio and confirm only the focused dataset surface is shown. |  |
| Click Logic Factory and confirm only the focused logic surface is shown. |  |
| Click Visual Replay and confirm only the focused replay surface is shown. |  |
| Click Evidence Cards and confirm proof cards and gaps are shown without aggregate evidence claims. |  |
| Click Engine Bridge and confirm engine.cli_help_smoke remains the only bridge action. |  |
| Click Package / Readiness and confirm No packaged executable and Local-only boundaries are clear. |  |
| Switch Low-glare slate / Amber desk / Graphite and confirm the selection persists locally. |  |
| Record any visual density, spacing, readability, or production-value issues. |  |

## Send Back

```text
Branch:
Commit:
Build result:
Tauri dev result:
Navigation works: PASS/FAIL
Pages feel focused: PASS/FAIL
Production-value improvement: PASS/FAIL
Theme selector works: PASS/FAIL
Bridge smoke result, if run:
Screenshots, if convenient:
Problems observed:
```
