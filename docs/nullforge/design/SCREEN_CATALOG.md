# SCREEN_CATALOG.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Catalog status

This catalog locks Batch A screen intent and gives later-screen placeholders. Later-screen placeholders are design guidance only, not permission to implement those features.

## Screen priority key

| Priority | Meaning |
|---|---|
| P0-A | Batch A design-authority screen. |
| P0-Later | Core product screen requiring preview/spec before implementation. |
| P1 | Useful supporting surface after core loop. |
| Deferred | Not active before separate authorization. |

## P0-A screens

### 1. Lab Cockpit / Shell Home

| Field | Value |
|---|---|
| Purpose | Orient the user to the local research environment and provide the first lawful action. |
| Entry point | App launch, Home nav. |
| Exit/back path | N/A root; navigates to selected primary action. |
| Primary action | Choose one of: Open Workspace, Create Workspace, Import Dataset. |
| Secondary actions | View full capability map, view all runs/evidence, open getting-started guide. |
| Required visible elements | Left rail, logo, product ethos, workspace selector, quick actions, action cards, capability snapshot, recent activity, workspaces/status side panels, footer microcopy. |
| Empty state | No workspace / no recent activity should be calm and guided. |
| Forbidden | Fake stats, milestone labels, internal branch/ticket labels, big theme controls, AI-magic copy, trading hype. |
| Approved reference | `assets/design-reference/approved_d4b_shell_home_lab_cockpit.png` |
| Status | Approved visual anchor. |

Implementation note:

```text
If backend/workspace behavior is not implemented yet, the implementation must represent unavailable actions honestly or use safe static/reference state according to the active ticket. This design artifact alone does not authorize workspace creation or import behavior.
```

### 2. Workspaces / Select or Create

| Field | Value |
|---|---|
| Purpose | Let user choose an existing local research environment, see archived environments, and understand storage context. |
| Entry point | Left rail Workspaces, Shell Home Open Workspace, workspace selector. |
| Exit/back path | Home or selected workspace open path. |
| Primary action | Open selected workspace or create new workspace where authorized. |
| Secondary actions | Archive tab, row menu, manage storage. |
| Required visible elements | Page title, workspace tabs, create button, workspace list, updated status, storage bar, settings/profile/engine docks. |
| Empty state | “No workspaces yet” with one calm create/open/import explanation. |
| Forbidden | File-system mutation claims unless implemented; fake large storage numbers if not backed by runtime state; broad folder scanning. |
| Approved reference | `assets/design-reference/approved_d4d_workspaces_theme_matched.png` |
| Status | Good enough for now. |

### 3. Settings / Appearance

| Field | Value |
|---|---|
| Purpose | House theme, density, scale, typography, and accessibility controls away from main workflow clutter. |
| Entry point | Left rail Settings → Appearance. |
| Exit/back path | Settings root / prior screen. |
| Primary action | Select appearance preset or density. |
| Secondary actions | Follow system theme, reduce motion, improve contrast, adjust interface scale. |
| Required visible elements | Settings subnav, theme cards, live preview, density options, accessibility toggles, interface scale, typography. |
| Empty state | Not applicable. |
| Forbidden | Placing appearance controls on Home; exaggerated theme picker; childish color controls; white-glare default. |
| Approved reference | `assets/design-reference/approved_d4d_settings_appearance_theme_matched.png` |
| Status | Good enough for now. |

## P0-Later screen placeholders

### 4. Dataset Studio

| Field | Design target |
|---|---|
| Purpose | Register datasets and tell the truth about source, schema, quality, and capability. |
| Primary action | Inspect/import/select dataset, depending active state. |
| Required doctrine | DatasetCapabilityMap gates chart/timeframe/test claims. |
| Style | Same D4B theme; clean capability summary; no magical import claims. |
| Preview required before implementation? | YES. |

### 5. DatasetCapabilityMap Detail

| Field | Design target |
|---|---|
| Purpose | Show what the selected dataset supports, approximates, blocks, or requires confirmation for. |
| Primary action | Review limitations / confirm missing metadata if authorized. |
| Required statuses | Supported, Not Supported, Approximate, Ambiguous, Needs Confirmation, Quarantined. |
| Preview required before implementation? | YES. |

### 6. Logic Factory

| Field | Design target |
|---|---|
| Purpose | Turn raw candidate ideas into LogicCards and compile-gated specs. |
| Primary action | Open/create LogicCard draft. |
| Required doctrine | Compile pass is legal-to-test, not evidence. Generated logic is quarantined. |
| Preview required before implementation? | YES. |

### 7. Engine Runs

| Field | Design target |
|---|---|
| Purpose | Show governed ResearchCore Engine runs and artifacts without expanding bridge claims. |
| Primary action | Inspect run / run allowed check where implemented. |
| Required doctrine | No bridge expansion without ticket/human gate. |
| Preview required before implementation? | YES. |

### 8. Visual Replay

| Field | Design target |
|---|---|
| Purpose | Explain one case with signal, known-at, entry, SL/TP, exit, and ambiguity labels. |
| Primary action | Inspect example / link back to EvidenceCard. |
| Required doctrine | Visual replay explains; evidence decides. |
| Preview required before implementation? | YES. |

### 9. EvidenceCard

| Field | Design target |
|---|---|
| Purpose | Summarize run artifacts, aggregate metrics, nulls, ablations, limitations, and allowed decision. |
| Primary action | Review decision status / next evidence action. |
| Required doctrine | No promotion without evidence/audit. No financial advice. |
| Preview required before implementation? | YES. |

### 10. Reports / Archive

| Field | Design target |
|---|---|
| Purpose | Preserve run/evidence/report history and archived/quarantined objects. |
| Primary action | Open historical record. |
| Required doctrine | Archive is memory without authority; quarantine cannot govern active decisions. |
| Preview required before implementation? | YES. |

## Deferred screens / features

```text
workspace creation runtime behavior
real dataset import
full ES.zip processing
AI/model proposal surfaces
export/share/report publishing
installer/signing/updater
broker/live trading
public alpha onboarding
cloud/auth/billing
```
