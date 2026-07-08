# Plan - M8Z-D6A-T001

Generated: 2026-07-08

## Goal

Import the approved D5 NullForge design authority into repo-local docs/assets so future UI work can cite canonical files under `docs/nullforge/design/`.

## Source Context Used

- `plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE_MANIFEST.md`
- External `tickets/nullforge/M8Z-D6A-T001/TICKET.md`
- External D5 design docs, source notes, manifest, checksums, and reference images
- Live `docs/nullforge/CURRENT_STATUS.md`, `SOURCE_INDEX.md`, and `DECISION_LEDGER.md`

## Assumptions

- The branch `docs/M8Z-D6A-design-authority-import` was created from `task/M8Z-clean-room-premium-frontend-shell @ eebe793`.
- D5 payload hashes match the source checksum list.
- No UI implementation is authorized by this ticket.
- The package's D5 docs can be copied as source artifacts; status/index/ledger edits should be additive and minimal.

## Scope

1. Import D5 design docs into `docs/nullforge/design/`.
2. Import approved D4B/D4D reference images into `docs/nullforge/design/assets/design-reference/`.
3. Import D5 source manifest/checksums/readme/source notes into `docs/nullforge/design/source/`.
4. Import M8Z-D6A milestone control docs into `docs/nullforge/milestones/M8Z-D6A/`.
5. Add T001 implementation reports and test/check evidence.
6. Update `CURRENT_STATUS.md`, `SOURCE_INDEX.md`, and `DECISION_LEDGER.md` to record the docs-only design authority import without claiming UI implementation.

## Out Of Scope

```text
app code
CSS/React/Tauri code
package/dependency/lockfile files
Tauri permissions/config
workspace activation
dataset import
bridge/sidecar behavior
ResearchCore Engine behavior
private/raw data or ES.zip
release/tag/deploy/package/signing/updater
M9/private alpha
AI/model activation
broker/live behavior
financial/trading/product-validation claims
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

## Forbidden Files And Folders

```text
apps/**
research_core/**
tests/**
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

## Steps

1. Create destination folders for design docs/assets/source records, D6A milestone docs, reports, and audits.
2. Copy the D5 design markdown files exactly into `docs/nullforge/design/`.
3. Copy the four approved D4B/D4D reference images into `docs/nullforge/design/assets/design-reference/`.
4. Copy D5 readme/manifest/checksums/source-boundary notes into `docs/nullforge/design/source/`.
5. Copy M8Z-D6A milestone docs into `docs/nullforge/milestones/M8Z-D6A/`.
6. Add a concise `README.md` under `docs/nullforge/design/` describing authority, inventory, and non-authorization.
7. Add a design file inventory and checksum report.
8. Add a new top status entry in `CURRENT_STATUS.md` for `M8Z-D6A_DESIGN_AUTHORITY_IMPORTED_DOCS_ONLY`.
9. Add `SOURCE_INDEX.md` entries for the imported D5 design docs/assets and M8Z-D6A milestone docs.
10. Add a `DECISION_LEDGER.md` entry recording the docs-only D5 design authority import and explicit non-claims.
11. Run required checks and record exact outputs.
12. Create implementor report artifacts and auditor prompt.

## Checks Required

```text
git status --short --branch
git diff --name-only
git diff --stat
git diff --check
git ls-files | findstr /i "ES.zip"
forbidden path diff check
docs/nullforge/design file inventory
checksum report for imported D5 docs/assets/source records
```

## Security, Privacy, And Data Notes

The source package contains design docs and reference images only. No raw/private datasets, ES.zip material, secrets, environment files, generated outputs, installers, or build products are in scope.

## Human Gate Triggers

Stop if implementation code, package/dependency changes, Tauri config, runtime behavior, bridge/workspace/dataset/sidecar behavior, ResearchCore Engine behavior, private data, or unresolved source conflicts are required.

## Rollback Or Repair Route

If a forbidden path appears in the diff, remove the offending change before audit. If source docs conflict with existing repo truth, stop and create a blocker report instead of resolving by changing code or broadening scope.

## Ready For Implementor

YES.
