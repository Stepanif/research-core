# NullForge Dev Helpers

Date: 2026-07-05

This folder contains owner-local development helpers only. These scripts are not release packaging, installer, signing, updater, private-alpha, or production distribution tools.

## Start NullForge Dev

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -HelpOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -BuildOnly
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\nullforge\start_nullforge_dev.ps1 -Launch
```

The helper runs only existing app-local commands:

```powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
```

It does not install dependencies, modify persistent environment variables, change Tauri permissions/capabilities/config, expand bridge commands, run real ResearchCore workflows, touch ES.zip/private/raw data, or create release artifacts.
