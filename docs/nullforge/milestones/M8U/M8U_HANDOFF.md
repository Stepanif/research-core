# M8U Handoff

Date: 2026-07-06
Milestone: M8U Product Content Hygiene + Premium Workbench Polish
State: M8U_PASS_READY_FOR_OWNER_PREMIUM_UI_REVIEW pending final commit, return ZIP, and owner launch
Base source: M8T committed head, 9da3b46

## Summary

M8U repairs the remaining M8T owner feedback: the workbench felt much better, but still had too much demo/proof exposition and did not yet feel production-scale premium.

M8U changes the app into a tighter local workbench surface:

- Primary pages use compact work states instead of long proof paragraphs.
- Missing capabilities are shown as blocked or not connected actions.
- Proof boundaries remain visible in compact status strips, a proof register, and scope modules.
- The low-glare theme system remains unchanged in authority: React state, CSS variables, and localStorage only.
- The existing engine.cli_help_smoke action remains available only on the Engine Bridge page.

## Scope

Changed app-local source only:

- apps/nullforge-desktop/src/App.tsx
- apps/nullforge-desktop/src/styles.css

No dependency, package, lockfile, Tauri config/capability/permission, Rust bridge, sidecar, process, workspace, filesystem, data import, ResearchCore Engine workflow, AI/model, broker/live, installer/signing/updater/public release, or claim-promotion work was added.

## Theme Status

Default theme: Low-glare slate.

Theme choices: Low-glare slate / Amber desk / Graphite.

Non-white default background: YES. Default --app-bg remains #111816.

## Owner Review Path

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

No packaged executable is proven.
