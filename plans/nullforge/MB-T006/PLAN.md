# MB-T006 Plan

Date: 2026-06-30
Ticket: MB-T006

## Objective

Close M4 with evidence matrix, source-of-truth updates, fresh audit, and explicit M5 hold.

## Allowed File Paths

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/milestones/M4/`
- `plans/nullforge/MB-T006/`
- `reports/nullforge/MB-T006/`
- `audits/nullforge/MB-T006/`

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
- M5/EvidenceCard implementation paths

## Implementation Steps

1. Add M4 handoff, acceptance, and evidence matrix docs.
2. Update `docs/nullforge/CURRENT_STATUS.md` to `M4_AUDIT_PASS_HUMAN_GATE_PENDING`.
3. Update `docs/nullforge/SOURCE_INDEX.md` with M4 artifacts and M5 hold.
4. Add MB-T006 role-loop artifacts.
5. Run Git hygiene, forbidden-path, JSON parse, app build, and boundary checks.
6. Create fresh audit report, findings, and repair prompt.

## Validation Commands

```powershell
git status --short --untracked-files=all
git diff --name-only
git diff --check
git diff --name-only -- src tests schemas pyproject.toml package.json pnpm-lock.yaml pnpm-workspace.yaml Cargo.toml Cargo.lock .github tools docs\reference
python -m json.tool fixtures\nullforge\m4\replay\synthetic_breakout_replay_card.json
python -m json.tool fixtures\nullforge\m4\replay\MANIFEST.json
python -m json.tool fixtures\nullforge\m4\render_states\synthetic_breakout_render_state.json
python -m json.tool fixtures\nullforge\m4\render_states\MANIFEST.json
pnpm --dir apps\nullforge-desktop build
rg -n "ES\.zip|private data|sidecar|Command::new|invoke_handler|permissions|@tauri-apps/plugin|writeFile|readFile|OpenAI|broker|live trading|financial advice|M5|EvidenceCard|aggregate evidence|market edge" docs/nullforge/CURRENT_STATUS.md docs/nullforge/SOURCE_INDEX.md docs/nullforge/milestones/M4 plans/nullforge/MB-T006 reports/nullforge/MB-T006 audits/nullforge/MB-T006
```

## Audit Criteria

- Changed paths are limited to the MB-T006 allowlist.
- M4 closeout state is `M4_AUDIT_PASS_HUMAN_GATE_PENDING`.
- M5 implementation is not authorized.
- M5 package generation only may be recommended after human gate, not executed.
- No dependency/package/Tauri permission/bridge/sidecar/file-read/runtime-data-import/engine/schema/test/CI/raw-private-data/ES.zip/M5 implementation/push/merge/release work occurred.

## Repair Limits

Repairs may only adjust MB-T006 docs, reports, audits, and bounded status/source-index text. Stop for human direction if repair would require forbidden scope.

## Human Gates

M4 human acceptance remains pending. M5 remains paused.

## Implementor Return

Return `M4_AUDIT_PASS_HUMAN_GATE_PENDING` or HOLD/REJECT with changed paths, checks run, audit result, repairs, and findings.
