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
| Confirm branch is task/M8R-owner-runnable-dev-trial-readiness or later M8S branch. | Yes |
| Confirm the app opens with a low-glare non-white background. | YES |
| Confirm the first screen says Evidence-first workbench for the current local dev app. | YES |
| Confirm the left rail shows NullForge, navigation, and a theme selector. | YES  |
| Change theme to Amber desk and Graphite, then back to Low-glare slate. | PASS |
| Confirm Evidence lane cards show M2, M3, M4, M5, and M7. | YES  |
| Confirm owner dev trial cards are visible. | YES  |
| Confirm guided placeholders are visible for Workspace, Data, Engine, and Package. | YES  |
| Confirm Boundaries are visible and do not imply release/product readiness. | YES  |
| Scroll to engine.cli_help_smoke and click Run smoke if appropriate. | OK  |
| Record any layout overlap, unreadable text, or theme problems. | I think things should be on separate pages when I click on the side panel. I'd rather not have anything on one giant page. This is also pretty low quality in terms of production value. As in it kinda works, but it's not aesthetically appealing and looks like a kid made a weekend side project. I want to take this more seriously in terms of UI/UX/Etc design. Also, it basically looks like a backend dev build. This isn't very marketable lol|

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
