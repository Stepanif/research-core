# VR-T003 Plan

Date: 2026-06-30
Ticket: VR-T003

## Objective

Create a deterministic Visual Replay render-state contract and synthetic dry-run render-state fixture that a static UI can display without file reads, engine execution, a chart library, dependency changes, or runtime renderer claims.

## Allowed File Paths

- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/render_states/`
- `docs/nullforge/milestones/M4/M4_REPLAY_RENDER_STATE_DRY_RUN.md`
- `plans/nullforge/VR-T003/`
- `reports/nullforge/VR-T003/`
- `audits/nullforge/VR-T003/`

## Forbidden Paths

- `src/`
- `tests/`
- `schemas/`
- `.github/`
- `tools/`
- `docs/reference/`
- root package or lock files
- `apps/nullforge-desktop/`
- `apps/nullforge-desktop/src-tauri/`
- any M5/EvidenceCard paths
- any raw/private data path

## Implementation Steps

1. Add `REPLAY_RENDER_STATE_CONTRACT.md`.
2. Add `synthetic_breakout_render_state.json` derived from the VR-T002 replay card.
3. Add a render-state manifest.
4. Add `M4_REPLAY_RENDER_STATE_DRY_RUN.md`.
5. Record implementation, changed files, test results, and auditor prompt.
6. Run JSON parse, Git diff hygiene, forbidden-path, and boundary scans.
7. Create fresh audit report, findings, and repair prompt.

## Validation Commands

```powershell
git status --short --untracked-files=all
git diff --name-only
git diff --check
git diff --name-only -- src tests schemas pyproject.toml package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock .github tools docs\reference
python -m json.tool fixtures\nullforge\m4\render_states\synthetic_breakout_render_state.json
python -m json.tool fixtures\nullforge\m4\render_states\MANIFEST.json
rg -n "ES\.zip|private data|sidecar|Command::new|invoke_handler|permissions|@tauri-apps/plugin|writeFile|readFile|OpenAI|broker|live trading|financial advice|M5|EvidenceCard|aggregate evidence|market edge|chart library|runtime renderer" docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md fixtures/nullforge/m4/render_states docs/nullforge/milestones/M4/M4_REPLAY_RENDER_STATE_DRY_RUN.md plans/nullforge/VR-T003 reports/nullforge/VR-T003 audits/nullforge/VR-T003
```

No app build is required unless app frontend files change.

## Audit Criteria

- Paths are limited to the VR-T003 allowlist.
- JSON parses.
- Contract and fixture include required boundary/non-claim text.
- No app code, dependency, Tauri permission, bridge, sidecar, engine, schema, test, CI, raw/private data, ES-derived fixture, M5, push, merge, tag, or release work occurred.

## Repair Limits

Repairs may only adjust VR-T003 docs, fixture JSON, reports, and audit files. Stop for human direction if repair would require forbidden scope.

## Human Gates

No human gate is expected if all checks pass. Any need for dependencies, app runtime changes, engine changes, private data, ES.zip, bridge/sidecar/Tauri expansion, or M5 work is a stop condition.

## Implementor Return

Return PASS/HOLD with changed paths, checks run, audit result, repairs, and any blocking findings.
