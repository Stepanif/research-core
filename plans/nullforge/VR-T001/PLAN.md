# VR-T001 Plan

Date: 2026-06-30
Ticket: VR-T001

## Allowed Files

- `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md`
- `docs/nullforge/milestones/M4/M4_VISUAL_REPLAY_CONTRACT.md`
- `plans/nullforge/VR-T001/*`
- `reports/nullforge/VR-T001/*`
- `audits/nullforge/VR-T001/*`

## Implementation Steps

1. Add the Visual Replay contract defining `ReplayCard`, `ReplayEvent`, `Overlay`, and `FrameRange`.
2. Add a milestone note pointing to the contract and preserving non-claims.
3. Add implementation, changed-file, test-result, and auditor prompt reports.
4. Run scoped git and boundary checks.
5. Create fresh audit outputs.

## Validation Commands

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- `git diff --name-only -- src tests schemas pyproject.toml package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock .github tools docs/reference`
- targeted boundary `rg` scans

No JSON parse or app build is required because VR-T001 creates no JSON fixtures and no app files.

## Repair Limits

Only wording or scoped docs/report fixes inside the allowed files may be repaired.

## Human Gates

Stop if implementation would require fixtures, app code, dependencies, Tauri/bridge/sidecar changes, engine changes, real/private data, M5 work, push, merge, or release.
