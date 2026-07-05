# M8R-T001 Context Bundle Manifest

Date: 2026-07-05
Ticket: M8R-T001

## Inputs Reviewed

| Path | Purpose |
| --- | --- |
| `docs/nullforge/CURRENT_STATUS.md` | Current local NullForge state and M8 carryforward. |
| `docs/nullforge/SOURCE_INDEX.md` | Source index and active phase record. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted local decision history. |
| `docs/nullforge/milestones/M8/` | M8 protocol-ready milestone artifacts. |
| `audits/nullforge/MB-T010/AUDIT_REPORT.md` | M8 closeout audit verdict. |
| `reports/nullforge/MB-T010/TEST_RESULTS.md` | M8 closeout checks. |
| `apps/nullforge-desktop/package.json` | Existing app-local scripts and dependency surface. |
| `apps/nullforge-desktop/src/App.tsx` | Desktop UI and bridge invocation source. |
| `apps/nullforge-desktop/src/styles.css` | Desktop UI style surface. |
| `apps/nullforge-desktop/src-tauri/tauri.conf.json` | Tauri app config and bundle status. |
| `apps/nullforge-desktop/src-tauri/capabilities/default.json` | Tauri permissions/capability surface. |
| `apps/nullforge-desktop/src-tauri/src/main.rs` | Existing Tauri command implementation. |
| `apps/nullforge-desktop/src-tauri/Cargo.toml` | Tauri crate metadata/dependency surface. |

## Commands Recorded

```powershell
git branch --show-current
git log -1 --oneline
git status --short --untracked-files=all
git diff --name-only
git diff --check
rg --files docs/nullforge plans/nullforge reports/nullforge audits/nullforge apps/nullforge-desktop
rg -n "M7|narrow MVP|synthetic|DatasetCapabilityMap|LogicCard|Visual Replay|EvidenceCard|engine\.cli_help_smoke|artifacts|invoke" apps/nullforge-desktop docs/nullforge
rg -n "M7|M2|M3|M4|M5|narrow MVP|synthetic|DatasetCapabilityMap|LogicCard|Visual Replay|EvidenceCard|engine\.cli_help_smoke|invoke|artifacts|button|section|cli help" apps/nullforge-desktop/src/App.tsx apps/nullforge-desktop/src/styles.css apps/nullforge-desktop/src-tauri/src/main.rs apps/nullforge-desktop/src-tauri/tauri.conf.json apps/nullforge-desktop/src-tauri/capabilities/default.json
git show -s --oneline origin/main
```

## Non-Blocking Artifact Drift

The expected prior M8 return ZIP was not present at:

```text
C:\Users\Filip\Desktop\NullForge_Codex_Returns\M8_OWNER_VALIDATION_PROTOCOL_READY_20260704_152408.zip
```

This is recorded as non-blocking for M8R-T001 because the repo branch, commit, source docs, and MB-T010 audit artifacts establish the accepted M8 protocol-ready state locally.
