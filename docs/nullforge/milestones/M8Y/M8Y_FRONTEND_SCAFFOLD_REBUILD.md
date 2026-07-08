# M8Y Frontend Scaffold Rebuild

State: PASS

## Implemented Structure

- `apps/nullforge-desktop/src/brand/NullForgeLogo.tsx`
- `apps/nullforge-desktop/src/data/appModel.ts`
- `apps/nullforge-desktop/src/data/pageContent.ts`
- `apps/nullforge-desktop/src/shell/AppShell.tsx`
- `apps/nullforge-desktop/src/shell/LeftRail.tsx`
- `apps/nullforge-desktop/src/shell/TopCommandBar.tsx`
- `apps/nullforge-desktop/src/shell/RightContextPanel.tsx`
- `apps/nullforge-desktop/src/shell/ResearchProfileDock.tsx`
- `apps/nullforge-desktop/src/shell/SettingsPopover.tsx`
- `apps/nullforge-desktop/src/pages/*Page.tsx`
- `apps/nullforge-desktop/src/ui/*.tsx`
- `apps/nullforge-desktop/src/styles.css`

## Result

The app shell now separates data, reusable UI, shell layout, page surfaces, and brand code. The rebuild keeps the existing page model and constrained engine check while removing the persistent rail theme selector, top-right duplicate current-page button, and overloaded page surfaces.

## Scope Boundary

No dependency, lockfile, package-manager, Tauri permission/config/capability, bridge, sidecar, workspace, filesystem, dataset, AI/model, broker/live, installer/signing/updater/release, push, merge, or tag change was made.