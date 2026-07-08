# M8R-T003 Owner Click Path

Date: 2026-07-05
Ticket: M8R-T003

## Dev App Launch

From the repo root:

```powershell
pnpm --dir apps/nullforge-desktop tauri dev
```

Expected process-level result from M8R-T002:

```text
nullforge-desktop.exe starts from apps\nullforge-desktop\src-tauri\target\debug
```

## What Filip Should See

1. A desktop window titled `NullForge`.
2. The top heading `NullForge integrated MVP flow proof`.
3. A status band summarizing DatasetCapabilityMap, Logic Factory, Visual Replay, EvidenceCard, and M7.
4. The `M7 proof` section with heading `Synthetic MVP integration flow`.
5. Static M7 flow steps for:
   - `M2` / `DatasetCapabilityMap`
   - `M3` / `LogicCard and dry-run TestPlan`
   - `M4` / `Visual Replay`
   - `M5` / `EvidenceCard`
   - `M7` / traceability and handoff state
6. M7 sections labelled `Traceability status`, `Not proven by M7`, and `No new authority`.
7. Later sections for M5, M4, M3, and M2 proof slices.
8. A lower section labelled `engine.cli_help_smoke` with a `Run smoke` button.

## Bridge Smoke Action

To test the existing bridge smoke in the app:

1. Scroll to `engine.cli_help_smoke`.
2. Click `Run smoke`.
3. The button label should change to `Running` while the call is active.
4. The app should display returned metadata, status, stdout/stderr excerpts, warnings, or errors.

Expected possible bridge outcomes:

```text
OK: .venv-qa-t005 exists and research_core.cli --help exits 0.
BLOCKED: fixed dev venv or CLI module is unavailable.
ERROR/TIMEOUT: command failed or exceeded the bounded timeout.
```

Any `BLOCKED`, `ERROR`, or `TIMEOUT` response is a valid owner observation to send back. It is not a reason for the owner to install or repair dependencies inside this M8R path unless a later scoped milestone authorizes that work.

## What This Proves

- The owner can launch a local dev desktop shell if the local environment matches M8R-T002.
- The M7 static integrated flow viewer is present in the initial app page source.
- The existing bridge smoke button is present by source and wired to the existing Tauri command.

## What This Does Not Prove

- No packaged executable or installer is proven.
- No release, signing, updater, or distribution readiness is proven.
- No real ResearchCore Engine workflow is proven.
- No real data import is proven.
- No owner-validation result is recorded.
- No product-validation, private-alpha, market-edge, trading-validity, or financial-advice claim is proven.
