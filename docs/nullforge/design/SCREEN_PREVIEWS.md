# SCREEN_PREVIEWS.md — NullForge Batch A

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Preview authority summary

| Preview | File | Status | Notes |
|---|---|---|---|
| D4B Shell Home / Lab Cockpit | `assets/design-reference/approved_d4b_shell_home_lab_cockpit.png` | APPROVED VISUAL ANCHOR | Primary theme/shell composition reference. |
| D4D Workspaces | `assets/design-reference/approved_d4d_workspaces_theme_matched.png` | GOOD ENOUGH FOR NOW | Uses D4B-matched theme; acceptable as supporting Batch A reference. |
| D4D Settings / Appearance | `assets/design-reference/approved_d4d_settings_appearance_theme_matched.png` | GOOD ENOUGH FOR NOW | Theme controls belong here; acceptable as supporting Batch A reference. |

## D4B Shell Home / Lab Cockpit — review notes

### Keep

```text
left rail scale and spacing
compact logo lockup
product ethos line at top
workspace selector top-right
quick actions compact menu
three guided primary cards
capability snapshot
recent activity grouped into runs/evidence
right-side workspace/status panels
matte obsidian theme
restrained gold/amber accents
bottom microcopy: “Nulls before conviction. Evidence before promotion.”
```

### Avoid during implementation

```text
fake runtime numbers if not backed by current state
unsupported Open Folder behavior
claiming workspace/data/import exists if ticket has not implemented it
turning quick actions into a broad feature menu
making capability snapshot imply real DCM if not available
```

### Acceptance meaning

The screen’s **visual grammar and theme** are approved. Runtime behavior must still be bounded by the implementation ticket.

## D4D Workspaces — review notes

### Keep

```text
same shell and theme
calm workspace list
clean Create New Workspace position
archived tab
storage summary at bottom
row actions restrained
```

### Repair later if needed

```text
make actual row states/data truthful
avoid fake storage values if not backed
ensure create/open actions are honestly gated
```

## D4D Settings / Appearance — review notes

### Keep

```text
Settings owns appearance controls
Appearance subnav selected
theme cards for Obsidian / Midnight / Graphite
live preview
Clean / Balanced / Expert density model
interface scale
accessibility toggles
```

### Repair later if needed

```text
fix exact typography/copy
ensure toggles reflect implemented settings only
avoid accidental dependency/storage claims
```

## Explicitly not approved as visual authority

| Artifact | Status | Reason |
|---|---|---|
| D4A competition board | HOLD | Too confusing and overwhelming. |
| D4A/R2 one-screen reset | HOLD | Too childish/generic. |
| D4C broad grid | HOLD / design memory only | Too much design-presentation behavior; theme drift. |
| M8Z shell | Implementation history only | Better than earlier shells, but not final visual authority. |

## Preview-to-code warning

Image text is reference-level only. Exact copy must come from `COPY_RULEBOOK.md`, `SCREEN_CATALOG.md`, and the active implementation plan.
