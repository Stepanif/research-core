# VISUAL_QA_RUBRIC.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Required verdicts

Every UI preview or implementation review returns exactly one:

```text
PASS
HOLD
REJECT
```

## Scorecard

Score each 1–5.

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| Product credibility | Scaffold/toy | Acceptable | Real premium research app |
| Theme fidelity | Palette drift | Mostly matched | D4B/D4D mood preserved |
| Visual hierarchy | Everything equal | Some priority | Clear eye path |
| New-user digestibility | Overwhelming | Understandable | One clear next action |
| Professional maturity | Childish/generic | Mature enough | Serious and distinctive |
| Evidence-first copy | Hype/dev terms | Mixed | Precise and trust-safe |
| Progressive disclosure | Dumps machinery | Partial | Power revealed gradually |
| Component rhythm | Card soup | Some variety | Coherent product grammar |
| Local/private feel | Web SaaS | Some local cues | Private desktop workbench |
| Scaffold smell | Strong | Present | Absent |

## PASS requirements

```text
D4B/D4D theme mood preserved.
No P0 blockers.
No scaffold/dev/demo language visible.
No fake stats or unsupported product claims.
Primary action is obvious within 3 seconds.
Settings owns appearance controls.
Research Profile remains collapsed bottom-left.
No internal milestone/ticket labels on product surfaces.
No white-glare SaaS surface.
No trading-hype or financial-advice implication.
```

## HOLD examples

```text
direction right but screen too dense
copy needs bounded repair
minor theme drift
status labels incomplete
component spacing/polish needs refinement
image text is distorted but layout is useful
implementation lacks screenshot evidence
```

## REJECT examples

```text
old scaffold essence returns
white/SaaS theme returns
childish dashboard icons dominate
screen becomes confusing/overwhelming
implementation invents product behavior
fake metrics/stats appear
trading signal/profit copy appears
navigation architecture breaks
```

## P0 visual blockers

```text
wrong logo/replacement logo
white or bright overwhelming background
missing back/home path on non-root screens
visible scaffold/mock/demo/internal milestone terms
primary action invisible or ambiguous
overlapping/unreadable text
fake runtime/product stats
financial advice / profit / edge-confirmed wording
appearance controls on main workflow surface
unsupported workspace/dataset/bridge behavior claimed as active
```

## P1 findings

```text
card soup
excessive visible modules
weak progressive disclosure
mixed theme fidelity
copy too technical
too many equal-weight panels
icons feel childish
status badges unclear
layout feels generic after removing logo/colors
```

## P2 findings

```text
minor spacing/radius/typography refinement
slight icon stroke mismatch
badge color tuning
small copy polish
secondary button hierarchy tweaks
```

## Scaffold smell test

Ask:

```text
If I removed the logo and gold accent, would this look like any starter dashboard?
```

If yes:

```text
HOLD or REJECT depending severity.
```

## Overwhelm test

Ask:

```text
Can a new user tell what to do first without understanding the whole pipeline?
```

If no:

```text
HOLD: reduce visible machinery, strengthen guided path, collapse advanced panels.
```

## Theme lock test

Ask:

```text
Does the background feel like the approved matte obsidian / graphite / blue-black D4B theme?
```

If no:

```text
HOLD: theme alignment before implementation authority.
```
