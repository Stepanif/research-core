# HUMAN_DESIGN_GATE.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Gate purpose

NullForge UI work cannot pass on build/tests alone. Human visual approval is required because UI quality depends on product taste, hierarchy, and credibility.

## Current D5 gate state

```text
D4B Shell Home / Lab Cockpit: APPROVED VISUAL ANCHOR
D4D Workspaces: GOOD ENOUGH FOR NOW
D4D Settings / Appearance: GOOD ENOUGH FOR NOW
D5 Design Authority Pack: READY_FOR_OWNER_REVIEW
Codex implementation: BLOCKED until explicit authorization
```

## Human gate required before

```text
Codex app-code UI implementation
merge/push/tag/release
M9/private alpha
workspace activation
real dataset import
bridge expansion
new dependencies
Tauri permission changes
installer/signing/updater
AI/model activation
broker/live behavior
exports/notifications/cloud/auth/billing
financial/trading/product-validation claims
```

## Design acceptance states

| State | Meaning | Next action |
|---|---|---|
| PASS | Design/implementation visually accepted for scoped ticket. | Continue to next gate/ticket. |
| HOLD | Direction is right; bounded repair needed. | Generate repair prompt/spec. |
| REJECT | Wrong direction or repeated scaffold/generic failure. | Replan design path. |

## D5 owner-review checklist

```text
[ ] Product identity feels right.
[ ] D4B theme lock is preserved.
[ ] Batch A screens are accurately described.
[ ] No forbidden claims are introduced.
[ ] Tokens/components/copy are implementation-useful.
[ ] Anti-patterns capture prior failures.
[ ] Next action is docs-only import or further previews, not code.
```

## Owner decision template

```text
State: OWNER_D5_DESIGN_AUTHORITY_REVIEW
Decision: PASS / HOLD_REPAIR_NEEDED / REJECT_REPLAN
Approved visual anchor: YES / NO
Batch A sufficient for docs-only import: YES / NO
Need Batch B previews before repo import: YES / NO
Authorize Codex docs-only design import package generation: YES / NO
Authorize Codex UI implementation: NO unless explicitly changed
Notes:
```

## Gate reminder

A docs-only import package may be authorized without authorizing UI implementation. Keep those separate.
