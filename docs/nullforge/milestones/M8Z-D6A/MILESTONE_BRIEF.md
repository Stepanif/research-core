# MILESTONE_BRIEF — M8Z-D6A — Design Authority Import + Safe Sync/Cleanup

Generated: 2026-07-08

## Goal

Promote the approved D5 NullForge design authority from downloadable design artifacts into the local `research-core` repo as docs/assets only, then safely push/merge the accepted local branch stack and clean only branches proven merged.

## Why now

The visual direction has reached `GOOD ENOUGH FOR NOW` for Batch A. Keeping the design authority only in chat/download artifacts risks context soup and Codex implementation drift. The UI/UX operating rule is that taste must become an artifact before implementation.

## Expected current state

```text
Remote main: likely stale at M1_WB_T001_AUDIT_PASS
Local accepted branch stack: advanced through M8Z
M8Z branch: task/M8Z-clean-room-premium-frontend-shell
M8Z head: eebe793
D5 design authority: approved/good-enough-for-now, not yet repo-imported
```

## Tickets

| Ticket | Purpose | Branch / mode | Gate |
|---|---|---|---|
| `M8Z-D6A-T001` | Import design docs/assets into repo docs. | `docs/M8Z-D6A-design-authority-import` | Audit PASS required. |
| `M8Z-D6A-T002` | Push/merge/safe branch cleanup. | ops on passed T001 branch/main | Stop on graph/diff/merge uncertainty. |

## Explicit non-goals

```text
No app-code implementation.
No UI/CSS/React/Tauri changes.
No dependencies or lockfile changes.
No workspace activation.
No dataset import.
No bridge or sidecar expansion.
No ResearchCore Engine changes.
No M9/private alpha.
No release, tag, installer, signing, updater, deployment, or packaging.
No product validation or trading-validity claims.
```

## Design authority being imported

```text
Obsidian Lab — Guided Workbench
matte obsidian / graphite background
subtle blue-black depth
restrained gold / amber accent
warm off-white text
soft dark glass panels
left rail desktop workbench shell
compact NullForge logo
clean / focused / professional / evidence-first
quiet founder edge through microcopy
```

Canonical microcopy:

```text
Nulls before conviction. Evidence before promotion.
```
