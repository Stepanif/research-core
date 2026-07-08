# WB-T004 Plan

Date: 2026-06-30
Ticket: WB-T004

## Objective

Add a static read-only Visual Replay proof surface to the existing desktop app using hardcoded synthetic M4 render-state data only.

## Allowed File Paths

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/milestones/M4/M4_READ_ONLY_VISUAL_REPLAY_VIEWER.md`
- `plans/nullforge/WB-T004/`
- `reports/nullforge/WB-T004/`
- `audits/nullforge/WB-T004/`

## Forbidden Paths

- root package or lock files
- app package or lock files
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

1. Add a hardcoded `visualReplayProof` constant in `App.tsx` using synthetic render-state fixture values.
2. Add a static Visual Replay section with metadata, synthetic bars, markers, annotations, and boundaries.
3. Add CSS for the Visual Replay display and responsive layout.
4. Add the M4 viewer source note and WB-T004 role-loop artifacts.
5. Run app build, diff hygiene, forbidden-path scan, and boundary scan.
6. Create fresh audit report, findings, and repair prompt.

## Validation Commands

```powershell
git status --short --untracked-files=all
git diff --name-only
git diff --check
git diff --name-only -- src tests schemas pyproject.toml package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock .github tools docs\reference
pnpm --dir apps\nullforge-desktop build
rg -n "ES\.zip|private data|sidecar|Command::new|invoke_handler|permissions|@tauri-apps/plugin|writeFile|readFile|OpenAI|broker|live trading|financial advice|M5|EvidenceCard|aggregate evidence|market edge|runtime data import|file read" apps/nullforge-desktop/src/App.tsx apps/nullforge-desktop/src/styles.css docs/nullforge/milestones/M4/M4_READ_ONLY_VISUAL_REPLAY_VIEWER.md plans/nullforge/WB-T004 reports/nullforge/WB-T004 audits/nullforge/WB-T004
```

## Audit Criteria

- Changed paths are limited to the WB-T004 allowlist.
- App build passes.
- UI display is static/read-only and contains M4 synthetic render-state proof data.
- No dependency/package/Tauri permission/bridge/sidecar/file-read/runtime-data-import/engine/schema/test/CI/raw-private-data/ES.zip/M5/push/merge/release work occurred.

## Repair Limits

Repairs may only adjust the WB-T004 app display, CSS, source note, and WB-T004 role-loop artifacts. Stop for human direction if repair would require forbidden scope.

## Human Gates

No human gate is expected if all checks pass. Any dependency, Tauri, bridge, sidecar, filesystem/workspace, data import, engine, private data, ES.zip, M5, release, or public-claim need is a stop condition.

## Implementor Return

Return PASS/HOLD with changed paths, checks run, app build result, audit result, repairs, and findings.
