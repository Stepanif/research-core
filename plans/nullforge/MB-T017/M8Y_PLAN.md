# MB-T017 M8Y Plan

## Context Curator

M8Y reuses the MB-T017 closeout slot after M8X. To preserve the existing M8X closeout record, M8Y closeout evidence is written as M8Y-named files in the same MB-T017 folders.

## Planner

1. Verify app-source scans and build.
2. Verify no forbidden package, Tauri, bridge, sidecar, workspace, filesystem, dataset, AI/model, broker/live, release, push, merge, or tag changes.
3. Update repo-local source-of-truth docs.
4. Commit scoped files.
5. Build Desktop return ZIP with SHA-256 sidecar.
6. Open NullForge for owner review after ZIP creation.

## Acceptance

M8Y_PASS_READY_FOR_OWNER_PREMIUM_SHELL_REVIEW.