# M8X Brand And Progressive Disclosure Implementation

## Brand Restoration

Implemented an app-local `NullForgeLogo` component in `apps/nullforge-desktop/src/App.tsx` with an inline SVG mark and wordmark. The mark uses existing CSS variables, has no external image dependency, no font file, and makes no trademark/legal claim.

## Calm Shell

The primary surface now centers on the page header action and a compact focus panel. The left rail keeps navigation but only shows detailed status for the active page. The Research Profile now exposes a compact current-state summary with rows collapsed under native details.

## Progressive Disclosure

Secondary page capability moved into native details accordions:

- setup sequence
- workbench areas
- page action detail
- requirements
- readiness actions
- engine scope

Tertiary engine command identifiers are inside collapsed diagnostics. Engine result output appears only after the owner runs the existing constrained check.

## Boundary

No dependency, lockfile, Tauri permission/config, bridge, sidecar, workspace, filesystem, dataset import, AI/model, broker/live, installer/signing/updater/release, or claim-promotion work was implemented.
