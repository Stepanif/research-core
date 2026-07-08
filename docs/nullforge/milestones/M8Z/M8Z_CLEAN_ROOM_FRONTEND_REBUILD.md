# M8Z Clean-Room Frontend Rebuild

State: PASS

## Active Structure

- `apps/nullforge-desktop/src/app/NullForgeApp.tsx`
- `apps/nullforge-desktop/src/app/appState.ts`
- `apps/nullforge-desktop/src/brand/NullForgeBrand.tsx`
- `apps/nullforge-desktop/src/shell/ShellLayout.tsx`
- `apps/nullforge-desktop/src/shell/Sidebar.tsx`
- `apps/nullforge-desktop/src/shell/CommandBar.tsx`
- `apps/nullforge-desktop/src/shell/ContextDrawer.tsx`
- `apps/nullforge-desktop/src/shell/SettingsDialog.tsx`
- `apps/nullforge-desktop/src/shell/ResearchProfileDock.tsx`
- `apps/nullforge-desktop/src/pages/*Page.tsx`
- `apps/nullforge-desktop/src/ui/Button.tsx`
- `apps/nullforge-desktop/src/ui/Badge.tsx`
- `apps/nullforge-desktop/src/ui/Panel.tsx`
- `apps/nullforge-desktop/src/ui/Disclosure.tsx`
- `apps/nullforge-desktop/src/ui/EmptyState.tsx`
- `apps/nullforge-desktop/src/styles/*.css`

## Removed From Active Use

The app root no longer imports the M8Y `shell/AppShell` path or the banned old shell/page/data scaffold names. The old active scaffold files were removed or replaced by new names and structure.

## Preserved Behavior

The existing `run_engine_cli_help_smoke` invoke remains the only bridge action exposed by the frontend.

## Scope Boundary

No dependency, package manager, lockfile, Tauri config/capability/permission, bridge expansion, sidecar/process/workspace/filesystem expansion, dataset import, ES/private data, AI/model activation, broker/live behavior, installer/signing/updater/release, push, merge, or tag change was made.