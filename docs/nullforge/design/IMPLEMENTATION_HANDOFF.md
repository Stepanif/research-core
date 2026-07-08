# IMPLEMENTATION_HANDOFF.md — NullForge D5

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Handoff status

```text
This is a design handoff foundation.
It is not a Codex implementation package.
It is not authorization to edit product code.
```

## What implementation agents must read

```text
design/nullforge/PRODUCT_IDENTITY.md
design/nullforge/INFORMATION_ARCHITECTURE.md
design/nullforge/SCREEN_CATALOG.md
design/nullforge/VISUAL_STYLE_BOARD.md
design/nullforge/SCREEN_PREVIEWS.md
design/nullforge/DESIGN_TOKENS.md
design/nullforge/COMPONENT_SYSTEM.md
design/nullforge/COPY_RULEBOOK.md
design/nullforge/VISUAL_QA_RUBRIC.md
design/nullforge/SCREENSHOT_REVIEW_FORM.md
design/nullforge/HUMAN_DESIGN_GATE.md
```

## Approved implementation target for first UI pass

Batch A only:

```text
Lab Cockpit / Shell Home
Workspaces / Select or Create
Settings / Appearance
```

Even for these screens, implementation requires a scoped Codex package with:

```text
context bundle
plan
acceptance criteria
allowed/forbidden files
implementation report
test results
screenshot evidence
audit report
human visual gate
```

## Required visual match

Implementations should match:

```text
Obsidian Lab — Guided Workbench
D4B Shell Home / Lab Cockpit theme and shell style
D4D Workspaces and Settings supporting screen grammar
```

## Forbidden implementation changes without separate authorization

```text
new dependencies
Tauri permission/capability changes
filesystem/workspace behavior expansion
sidecar/process/bridge expansion
workspace create/select runtime implementation
real dataset import
ResearchCore Engine command expansion
ES.zip or private/raw data handling
AI/model activation
broker/live behavior
exports/notifications/cloud/auth/billing
installer/signing/updater/release
push/merge/tag/publish
financial/trading/product-validation claims
```

## UI implementation acceptance criteria

A future Codex UI ticket cannot pass unless:

```text
Batch A screens match approved D4B/D4D theme.
No old scaffold imports/active shell remnants remain where replaced.
No fake stats or unsupported runtime claims appear.
No internal milestone/ticket labels appear in product UI.
Theme controls are only under Settings / Appearance.
Research Profile is collapsed bottom-left.
Top-right redundant page buttons are absent.
No white-glare or childish dashboard styling.
Copy follows COPY_RULEBOOK.md.
Screenshots are captured and reviewed.
Human visual gate explicitly passes.
```

## Screenshot evidence required later

```text
reports/nullforge/[TICKET_ID]/screenshots/01_lab_cockpit.png
reports/nullforge/[TICKET_ID]/screenshots/02_workspaces.png
reports/nullforge/[TICKET_ID]/screenshots/03_settings_appearance.png
reports/nullforge/[TICKET_ID]/SCREENSHOT_REVIEW_NOTES.md
audits/nullforge/[TICKET_ID]/HUMAN_VISUAL_GATE.md
```

## Suggested next implementation milestone name

Do not use yet unless explicitly authorized:

```text
M8Z-D6A — Design Authority Repo Import, Docs Only
```

Then, only after owner approval:

```text
M8Z-D7 — Batch A Approved UI Implementation from Design Authority
```

## Recommended D6A scope

D6A should be docs/assets import only:

```text
add design/nullforge/* artifacts
add approved design-reference assets
update SOURCE_INDEX / CURRENT_STATUS only to record design-authority import state
no app code
no package/dependency/Tauri config changes
no runtime behavior
```

## Auditor focus for future Codex implementation

```text
Does implementation follow design artifacts?
Does it avoid forbidden scope?
Do screenshots match approved references?
Did tests/build pass?
Did the auditor avoid grading their own work?
Did human visual gate explicitly pass?
```
