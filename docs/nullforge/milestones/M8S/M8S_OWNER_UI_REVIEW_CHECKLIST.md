# M8S Owner UI Review Checklist

Date: 2026-07-06

## Run Path

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

## Checklist

| Step | Owner observation |
| --- | --- |
| Confirm branch is task/M8R-owner-runnable-dev-trial-readiness or later M8S branch. | |
| Confirm the app opens with a low-glare non-white background. | YES / NO |
| Confirm the first screen says Evidence-first workbench for the current local dev app. | YES / NO |
| Confirm the left rail shows NullForge, navigation, and a theme selector. | YES / NO |
| Change theme to Amber desk and Graphite, then back to Low-glare slate. | PASS / FAIL |
| Confirm Evidence lane cards show M2, M3, M4, M5, and M7. | YES / NO |
| Confirm owner dev trial cards are visible. | YES / NO |
| Confirm guided placeholders are visible for Workspace, Data, Engine, and Package. | YES / NO |
| Confirm Boundaries are visible and do not imply release/product readiness. | YES / NO |
| Scroll to engine.cli_help_smoke and click Run smoke if appropriate. | OK / BLOCKED / ERROR / TIMEOUT / NOT RUN |
| Record any layout overlap, unreadable text, or theme problems. | |

## Send Back

```text
Branch:
Commit:
Build result:
Tauri dev result:
Low-glare default visible: YES/NO
Theme selector works: PASS/FAIL
Evidence lane visible: YES/NO
Guided placeholders visible: YES/NO
Bridge smoke result:
Screenshots, if convenient:
Problems observed:
```
