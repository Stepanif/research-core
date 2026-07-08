# COMPONENT_SYSTEM.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Component system principle

```text
Components are product grammar, not generic containers.
```

Every component should express one of the NullForge ideas:

```text
local workspace
capability boundary
untrusted candidate
controlled run
traceable artifact
replay as witness
evidence as decision input
```

## Core shell components

### AppShell

| Field | Spec |
|---|---|
| Purpose | Global desktop workbench frame. |
| Anatomy | Sidebar, top context strip, main surface, optional right panel, footer. |
| States | no workspace, workspace selected, engine unavailable, normal. |
| Do | preserve D4B theme; use dark matte frame. |
| Don't | become generic dashboard grid or white SaaS page. |

### LeftRail

| Field | Spec |
|---|---|
| Purpose | Stable navigation geography. |
| Items | Home, Workspaces, Dataset Studio, Logic Factory, Engine Runs, Visual Replay, Evidence, Reports, Settings. |
| Active state | Gold accent bar + subtle dark gold glow/background. |
| Footer dock | Research Profile + Engine status. |
| Don't | duplicate nav as top-right page buttons. |

### ProductLockup

| Field | Spec |
|---|---|
| Purpose | Show compact NullForge brand. |
| Anatomy | Logo mark, NULLFORGE, Local Research Workbench. |
| Placement | Top-left in sidebar. |
| Don't | replace owner-approved logo or make giant logo dominate routine screens. |

### TopContextBar

| Field | Spec |
|---|---|
| Purpose | Ethos + active workspace + quick actions. |
| Copy | `Clean • Focused • Professional • Evidence-First` and `Guided Experience • Progressive Disclosure • Premium Dark UI`. |
| Controls | Workspace selector, Quick Actions. |
| Don't | become a navigation buffet or debug header. |

### ResearchProfileDock

| Field | Spec |
|---|---|
| Purpose | Collapsed local profile context. |
| Placement | Bottom-left above engine status. |
| Anatomy | initials/icon, label, local/standard copy, chevron. |
| Don't | become large floating profile card. |

### EngineStatusDock

| Field | Spec |
|---|---|
| Purpose | Compact ResearchCore Engine availability. |
| States | online, unavailable, check failed, unknown. |
| Copy | “Engine Online”, “ResearchCore Engine vX.Y.Z” when known. |
| Don't | imply broad bridge/sidecar behavior unless proven. |

## Batch A components

### ActionCard

| Field | Spec |
|---|---|
| Purpose | One guided action choice on Home. |
| Variants | Open Workspace, Create Workspace, Import Dataset. |
| Anatomy | icon, title, short description, contained button. |
| Behavior | Button state must match implemented authority. |
| Don't | use giant cartoon icons or fake active actions. |

### CapabilitySnapshot

| Field | Spec |
|---|---|
| Purpose | Summarize dataset capability without opening detail. |
| Anatomy | title, source note, cells with capability name/value/status. |
| Copy rule | Include “Based on [DatasetCapabilityMap]” only if that object exists in current runtime/docs. |
| Don't | pretend real capability proof exists in UI if current implementation is static. |

### ActivityPanel

| Field | Spec |
|---|---|
| Purpose | Recent runs/evidence as navigable memory. |
| Variants | Recent Engine Runs, Recent Evidence. |
| Row anatomy | name, time, status badge, chevron. |
| Don't | invent fake profit/loss or trading performance claims. |

### WorkspaceList

| Field | Spec |
|---|---|
| Purpose | Select/manage research environments. |
| Anatomy | folder icon, workspace name, description, updated status, open button, row menu. |
| States | active, archived, missing, unhealthy. |
| Don't | scan arbitrary folders or imply destructive management before implementation. |

### StorageSummary

| Field | Spec |
|---|---|
| Purpose | Show local storage context. |
| Required | Source must be real runtime state or safe placeholder clearly bounded by implementation ticket. |
| Don't | fake exact storage values in product surfaces without backed state. |

### ThemeCard

| Field | Spec |
|---|---|
| Purpose | Select appearance preset. |
| Variants | Obsidian, Midnight, Graphite. |
| Anatomy | preview thumbnail, title, description, selected indicator. |
| Don't | create rainbow/theme playground on main workflow screens. |

### DensitySelector

| Field | Spec |
|---|---|
| Purpose | Choose Clean / Balanced / Expert. |
| Default | Clean. |
| Don't | default to Expert; do not expose density controls outside Settings. |

### LivePreviewPanel

| Field | Spec |
|---|---|
| Purpose | Show small preview of theme/density. |
| Placement | Settings / Appearance only. |
| Don't | treat preview image text as exact copy authority. |

## Later product components

These are design placeholders and require screen previews before implementation.

| Component | Purpose | Required future preview? |
|---|---|---:|
| DatasetManifestCard | Show dataset identity/source/quality. | YES |
| CapabilityMapTable | Display support/blocked/ambiguous statuses. | YES |
| LogicCardRow | Show LogicCard state and compile eligibility. | YES |
| CompilerGatePanel | Show pass/hold/reject and blockers. | YES |
| RunArtifactRow | Show run artifact trace. | YES |
| ReplayChartFrame | Show replay with known-at labels. | YES |
| EvidenceDossier | Show metrics/nulls/ablations/limitations. | YES |
| DecisionPanel | Promote/repair/archive/quarantine decision UI. | YES |

## Component anti-rules

```text
Do not make every component the same rounded rectangle.
Do not use huge icons as decoration.
Do not use backend terms as labels.
Do not use color-only status.
Do not hide limitations inside hover-only tooltips.
Do not make every card equal weight.
```
