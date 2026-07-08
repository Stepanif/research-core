# VR-T004 Plan

Date: 2026-06-30
Ticket: VR-T004

## Objective

Document the ambiguity boundary for OHLC-only bars and how Visual Replay overlays must display unknown or assumed first-hit sequencing without false precision.

## Allowed File Paths

- `docs/nullforge/visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md`
- `docs/nullforge/milestones/M4/M4_LIMITATIONS_AND_NON_CLAIMS.md`
- `plans/nullforge/VR-T004/`
- `reports/nullforge/VR-T004/`
- `audits/nullforge/VR-T004/`

## Forbidden Paths

- app code
- root/app package or lock files
- `apps/nullforge-desktop/src-tauri/`
- `src/`
- `tests/`
- `schemas/`
- `.github/`
- `tools/`
- `docs/reference/`
- raw/private data paths
- M5/EvidenceCard paths

## Implementation Steps

1. Add `INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md`.
2. Add `M4_LIMITATIONS_AND_NON_CLAIMS.md`.
3. Add VR-T004 role-loop artifacts.
4. Run Git diff hygiene, forbidden-path scan, and boundary scan.
5. Create fresh audit report, findings, and repair prompt.

## Validation Commands

```powershell
git status --short --untracked-files=all
git diff --name-only
git diff --check
git diff --name-only -- src tests schemas pyproject.toml package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock .github tools docs\reference
rg -n "ES\.zip|private data|sidecar|Command::new|invoke_handler|permissions|@tauri-apps/plugin|writeFile|readFile|OpenAI|broker|live trading|financial advice|M5|EvidenceCard|aggregate evidence|market edge|first-hit|OHLC-only" docs/nullforge/visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md docs/nullforge/milestones/M4/M4_LIMITATIONS_AND_NON_CLAIMS.md plans/nullforge/VR-T004 reports/nullforge/VR-T004 audits/nullforge/VR-T004
```

No JSON parse or app build is required because VR-T004 creates docs only.

## Audit Criteria

- Changed paths are limited to the VR-T004 allowlist.
- Policy states OHLC-only cannot prove exact intrabar first-hit order.
- Policy requires Visual Replay to show assumptions or unknowns.
- No dependency/package/Tauri permission/bridge/sidecar/file-read/runtime-data-import/engine/schema/test/CI/raw-private-data/ES.zip/M5/push/merge/release work occurred.

## Repair Limits

Repairs may only adjust VR-T004 docs, reports, and audit artifacts. Stop for human direction if repair would require forbidden scope.

## Human Gates

No human gate is expected if all checks pass. Any dependency, Tauri, bridge, sidecar, filesystem/workspace, data import, engine, private data, ES.zip, M5, release, or public-claim need is a stop condition.

## Implementor Return

Return PASS/HOLD with changed paths, checks run, audit result, repairs, and findings.
