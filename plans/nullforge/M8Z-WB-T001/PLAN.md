# M8Z-WB-T001 Plan

## Context Curator

- Source pack: extracted M8Z clean-room rebuild bundle from Downloads and verified checksums.
- Base: 	ask/M8Y-premium-shell-rebuild @ d4df7b9 with a clean working tree.
- Owner problem: M8Y still felt like patched early development scaffolding and the logo was wrong.
- Scope: app-local frontend source plus M8Z docs/plans/reports/audits only.

## Planner

1. Preserve current no-dependency, no-permission, no-bridge-expansion boundaries.
2. Use the supplied logo asset directly unless it is not credible.
3. Replace active M8Y shell imports with a new clean-room structure.
4. Preserve the existing engine availability check only.
5. Run scans/build before closeout.

## Acceptance

- Preflight, owner rejection import, and logo asset verification complete.
- No forbidden scope expansion.
- App-source scans and build pass.