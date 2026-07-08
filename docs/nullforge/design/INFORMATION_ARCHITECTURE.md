# INFORMATION_ARCHITECTURE.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## IA principle

```text
Reveal power progressively.
Default screens orient the user around the next lawful action.
Advanced machinery stays one layer deeper.
```

## Shell model

NullForge uses a desktop workbench shell, not a web dashboard shell.

```text
┌──────────────────────────────────────────────────────────────┐
│ Top context strip: product ethos / active workspace / quicks │
├──────────────┬───────────────────────────────┬───────────────┤
│ Left rail    │ Main work surface             │ Optional lens  │
│ Product zones│ Current screen / module        │ Status/context │
│ Profile dock │                               │ where useful   │
└──────────────┴───────────────────────────────┴───────────────┘
```

## Top-level navigation

Primary left rail order:

```text
Home
Workspaces
Dataset Studio
Logic Factory
Engine Runs
Visual Replay
Evidence
Reports
Settings
```

Notes:

- `Home` means Lab Cockpit / Shell Home.
- `Evidence` means Evidence Cards, evidence-ready records, and audit-oriented review.
- `Reports` covers archive/history/report surfaces later; it is a placeholder track, not export authorization.
- Theme controls belong inside `Settings / Appearance`, never on the main workflow surface.

## Persistent regions

| Region | Purpose | Rule |
|---|---|---|
| Left rail | Stable product geography | Icon + label; no redundant top-right page nav. |
| Product header | App identity and ethos | Use `Clean • Focused • Professional • Evidence-First`. |
| Workspace selector | Current workspace context | Visible top-right when workspace exists. |
| Quick Actions | Secondary compact menu | Must not become feature buffet. |
| Research Profile dock | Local profile/settings identity | Collapsed bottom-left. |
| Engine status dock | Local engine state | Compact, honest, no fake claims. |
| Footer | doctrine microcopy / version / guide | Quiet edge, not marketing hype. |

## Screen hierarchy rule

Every screen must answer, in order:

```text
1. Where am I?
2. What object/context am I looking at?
3. What is the next lawful action?
4. What is blocked or needs attention?
5. Where can I inspect details?
```

## Progressive disclosure model

| Layer | Shows | Avoids |
|---|---|---|
| Clean default | one current context, one main action, a few status hints | feature dump |
| Balanced workbench | overview + recent activity + capability snapshot | every diagnostic |
| Expert/detail | full manifests, logs, capability rows, audits | pretending internals are needed on first contact |

## Back and exit behavior

```text
Every detail screen has back-to-parent behavior.
Every modal/wizard has close/cancel.
Workspace-level screens return to Workspaces or Home.
Dataset detail returns to Dataset Studio.
Capability map returns to dataset detail.
LogicCard detail returns to Logic Factory.
Run detail returns to Engine Runs.
Replay detail returns to Replay Browser or EvidenceCard.
EvidenceCard detail returns to Evidence.
Settings subpages return to Settings root.
```

## Non-root screen requirements

- Clear screen title.
- Parent breadcrumb or back affordance.
- One dominant action or clear read-only state.
- Status and limitations visible where relevant.
- No dead ends.

## Product state map

| State family | Examples | UI behavior |
|---|---|---|
| Workspace | none, selected, unhealthy, archived | Shell controls gated; guided choices. |
| Engine | unavailable, online, check failed | Compact status, diagnostics link. |
| Dataset | missing, manifest ready, capability ready, quarantined | Dataset Studio controls next lawful step. |
| Logic | draft, compile hold, compiled, quarantined | Logic Factory shows legal-to-test boundary. |
| Run | not started, queued, running, failed, complete | Engine Runs owns run state. |
| Replay | unavailable, ready, ambiguous, unsupported | Replay labels limitation. |
| Evidence | draft, ready, audit pending, repair, promoted-for-next-test | EvidenceCard owns decision language. |

## Batch A screen IA

### Lab Cockpit / Shell Home

Purpose:

```text
Orient the user and show the next low-friction research entry point.
```

Default composition:

```text
welcome / local research message
three primary action cards
capability snapshot
recent activity
my workspaces / system status side panels
quiet footer doctrine line
```

### Workspaces

Purpose:

```text
Select, create, archive, or inspect research environments without showing implementation guts.
```

Default composition:

```text
title + tabs
workspace list
create button
storage summary
minimal row actions
```

### Settings / Appearance

Purpose:

```text
Change appearance/density/accessibility without cluttering the main workbench.
```

Default composition:

```text
settings left subnav
theme cards
live preview
density / interface scale / typography / accessibility options
```

## Later screen IA placeholders

Later screens should follow the same shell and theme. They are **not** implementation authorization in this pack:

```text
Dataset Studio
DatasetCapabilityMap
Logic Factory
Engine Runs
Visual Replay
EvidenceCard
Reports / Archive
```
