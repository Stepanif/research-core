# M8R Limitations and Non-Claims

Date: 2026-07-05
Milestone: M8R Owner-Runnable Dev Trial Readiness

## Positive Claim Allowed

M8R may claim only:

```text
The local repo has a dev-command runnable NullForge desktop app path.
The frontend build passed.
A bounded Tauri dev smoke observed nullforge-desktop.exe.
The M7 static flow viewer and engine.cli_help_smoke button are source-visible.
Filip has an owner runbook/checklist/helper for a dev trial.
```

## Limitations

- The app is launched with dev commands only.
- No packaged executable, installer, signing, updater, or release artifact is proven.
- M8R process-level launch proof does not include screenshot-level UI proof.
- M8R does not click the bridge button; bridge result remains an owner observation.
- The M7 viewer is static/read-only.
- The bridge smoke is the existing `engine.cli_help_smoke` only.
- The bridge smoke may return `BLOCKED` if `.venv-qa-t005` or `research_core.cli` is unavailable on the owner machine.

## Non-Claims

M8R does not prove or authorize:

- M9/private alpha;
- owner-validation result completion;
- product validation;
- market edge;
- trading validity;
- financial advice;
- public release;
- private alpha release;
- installer/signing/updater;
- dependency additions or upgrades;
- Tauri permission/capability/config expansion;
- bridge command expansion;
- sidecar/process/workspace/filesystem expansion;
- real ResearchCore Engine workflow execution;
- ES.zip/private/raw data or ES-derived fixtures;
- AI/model activation;
- broker/live behavior;
- legal/trademark/data-license clearance.

## Required Owner Language

Use:

```text
Dev app launch path is ready for owner trial.
```

Do not use:

```text
Executable is ready.
Installer is ready.
Product is validated.
Private alpha is ready.
ResearchCore Engine workflow is proven.
Market edge is proven.
Financial advice is supported.
```
