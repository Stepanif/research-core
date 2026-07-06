# M8T Handoff

Date: 2026-07-06
Milestone: M8T Product-Grade Workbench Shell Navigation + UI Polish
State: M8T_PASS_READY_FOR_OWNER_PRODUCT_UI_REVIEW pending final commit and launch at closeout
Base source: M8S committed head plus owner feedback record, 802be2d

## Summary

M8T repairs the M8S owner UI issue by turning the left rail into real in-app navigation and replacing the one-giant-page default with seven focused workbench pages: Workbench Home, Dataset Studio, Logic Factory, Visual Replay, Evidence Cards, Engine Bridge, and Package / Readiness.

The app remains a local dev review surface. It does not add dependency, lockfile, Tauri permission, bridge command, sidecar, workspace, dataset import, ResearchCore Engine workflow, AI/model, broker/live, or release behavior.

## App Changes

- React page state added with active pages: home, dataset, logic, replay, evidence, engine, package.
- Rail buttons now update active navigation state, page heading, main content, status, and next action.
- Home page focuses on owner feedback repair and page map instead of stacking every proof surface.
- Dataset, Logic, Replay, Evidence, Engine, and Package pages each have dedicated content and placeholder UX.
- Existing engine.cli_help_smoke action remains isolated to the Engine Bridge page.
- Theme selector remains React state plus CSS variables plus localStorage only.

## Theme Status

Default theme: Low-glare slate.

Theme choices: Low-glare slate / Amber desk / Graphite.

Non-white default background: YES. Default --app-bg remains #111816.

## Verification To Record At Closeout

- git diff --check
- pnpm --dir apps/nullforge-desktop build
- source scans for forbidden claim language and forbidden-scope terms
- git status --short --untracked-files=all
- git diff --stat 7cf5f6d...HEAD

## Owner Review Path

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

No packaged executable is proven.
