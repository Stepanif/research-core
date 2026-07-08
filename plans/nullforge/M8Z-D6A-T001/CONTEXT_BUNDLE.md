# Context Bundle - M8Z-D6A-T001

Generated: 2026-07-08

## Ticket Summary

`M8Z-D6A-T001` imports the approved D5 NullForge design authority into `research-core` as docs/assets only.

The ticket exists so future UI work can reference repo-local design authority instead of chat/download memory. It does not authorize UI implementation.

## Mission Slice

Promote the D5 design docs, source notes, checksum records, and D4B/D4D reference images into repo-local NullForge documentation paths.

No app behavior, runtime behavior, package metadata, dependency, Tauri, bridge, workspace, dataset, sidecar, release, or product-validation surface is in scope.

## Source Docs Used

External package:

- `README.md`
- `milestones/nullforge/M8Z-D6A/MILESTONE_BRIEF.md`
- `milestones/nullforge/M8Z-D6A/TICKET_QUEUE.md`
- `milestones/nullforge/M8Z-D6A/DEPENDENCY_MAP.md`
- `milestones/nullforge/M8Z-D6A/HUMAN_GATE_TRIGGERS.md`
- `tickets/nullforge/M8Z-D6A-T001/TICKET.md`
- `payload/d5_source_pack/MANIFEST.md`
- `payload/d5_source_pack/SHA256SUMS.txt`
- `payload/d5_source_pack/README_D5_DESIGN_AUTHORITY_PACK.md`
- `payload/source-notes/SOURCE_AND_BOUNDARY_NOTES.md`
- `payload/design/nullforge/IMPLEMENTATION_HANDOFF.md`
- `payload/design/nullforge/HUMAN_DESIGN_GATE.md`

Live repo:

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/DECISION_LEDGER.md`
- `audits/nullforge/M8Z-WB-T006/AUDIT_REPORT.md`

## Repo Branch And Head State

Required first checks were run before starting:

```text
git status --short --branch
git branch --all --contains eebe793
git log --oneline --decorate --graph --all --max-count=80
```

Observed baseline:

```text
Branch before T001: task/M8Z-clean-room-premium-frontend-shell
Head: eebe793 feat(nullforge): rebuild M8Z clean-room premium shell
Worktree: clean
Branch containing eebe793: task/M8Z-clean-room-premium-frontend-shell
```

T001 branch:

```text
docs/M8Z-D6A-design-authority-import
```

## Expected Base And Drift

Expected base is `task/M8Z-clean-room-premium-frontend-shell @ eebe793`.

The package notes that remote GitHub `main` may still be stale at an older M1/WB-T001 state. That does not invalidate the accepted local M8Z branch stack, but it does mean T002 must separately verify branch graph, PR diff, and merge safety before any sync/cleanup action.

## D5 Payload Verification

Source ZIP:

```text
C:\Users\Filip\Downloads\NullForge_M8Z-D6A_Codex_Design_Authority_Import_and_Safe_Sync_FULL_20260708.zip
SHA-256: 250CD79F0532725097754704B9D7A063EFF72C40B50D736B16CFFA505251942B
```

Extracted D5 control files, design docs, and reference image hashes were checked against `payload/d5_source_pack/SHA256SUMS.txt`; observed hashes matched the D5 manifest entries.

M8Z return ZIP evidence carried by the D5 source notes:

```text
B61691B6286AA6EF101AC830FE54433247CE42325998A76C3270682B72BF2DC3  M8Z_CLEAN_ROOM_PREMIUM_SHELL_20260707_135955.zip
```

## Allowed Files And Folders

```text
docs/nullforge/design/**
docs/nullforge/milestones/M8Z-D6A/**
plans/nullforge/M8Z-D6A-T001/**
reports/nullforge/M8Z-D6A-T001/**
audits/nullforge/M8Z-D6A-T001/**
docs/nullforge/CURRENT_STATUS.md
docs/nullforge/SOURCE_INDEX.md
docs/nullforge/DECISION_LEDGER.md
```

## Forbidden Files And Actions

```text
apps/**
research_core/**
tests/** unless an existing docs-only check harness is explicitly justified
package.json
pnpm-lock.yaml
Cargo.toml
Cargo.lock
.github/**
.env
node_modules/
dist/
src-tauri/target/
src-tauri/gen/
ES.zip
private/raw datasets
installer/build outputs
```

Forbidden actions include implementation code changes, dependency changes, Tauri permission/config changes, workspace or dataset behavior changes, bridge/sidecar expansion, release/tag/deploy/package/signing/updater work, M9/private alpha, AI/model activation, broker/live behavior, and legal/trading/financial/product-validation claims.

## Required Checks

At minimum:

```text
git status --short --branch
git diff --name-only
git diff --stat
git diff --check
git ls-files | findstr /i "ES.zip"
forbidden path diff check
docs/assets inventory and checksum report
```

## Human Gate Triggers

Stop if:

```text
app code must change
CSS/React/Tauri code must change
package/dependency/lockfile must change
Tauri permissions/config must change
workspace/dataset/bridge/sidecar behavior would change
ResearchCore Engine behavior would change
full/private data appears
source-of-truth conflict cannot be resolved docs-only
```

## Current Repo Context

`CURRENT_STATUS.md` records M8Z as `M8Z_PASS_READY_FOR_OWNER_CLEAN_ROOM_UI_REVIEW`, with owner review pending and no packaged executable or product-validation claim.

`SOURCE_INDEX.md` already lists M8Z implementation history artifacts and makes clear that M8Z is UI-only, with no owner validation results and no packaged executable proof. It does not yet list repo-local D5 design authority docs/assets.

`DECISION_LEDGER.md` currently ends with `NF-D0017`, accepting M8Z as a bounded clean-room premium frontend shell rebuild. It does not yet record the D5 design-authority import decision.

`audits/nullforge/M8Z-WB-T006/AUDIT_REPORT.md` verdict is `PASS`. Residual risk: screenshot-level visual proof was not captured by Codex; owner visual review remains required.

## Open Questions

None blocking for T001. The package scope is explicit and docs-only.

## Ready For Planner Verdict

YES.
