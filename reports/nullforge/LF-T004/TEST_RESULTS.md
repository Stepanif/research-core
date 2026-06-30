# LF-T004 Test Results

Date: 2026-06-30

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only LF-T004 scoped docs, fixtures, plans, reports, and audits were present before commit. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files were LF-T004 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No unauthorized `src/`, `tests/`, `schemas/`, `.github/`, package, dependency, app/Tauri, bridge, sidecar, engine-internal, ES.zip/private-data, release, or M4 path appeared. |
| JSON parse check | PASS | CompiledLogicSpec and TestPlan fixture JSON files parsed successfully. |
| Fixture keyword scan | PASS | Dry-run fixtures include CompiledLogicSpec, TestPlan, no engine run, no bridge expansion, no evidence, no ES.zip/private data, and M4 non-authorization language. |

## Skipped

- Runtime compiler tests: LF-T004 adds no runtime compiler code.
- Engine/backtest commands: forbidden for LF-T004.
- App build: LF-T004 adds no app/frontend changes.
- Schema validation: no formal JSON schema exists for M3 CompiledLogicSpec or TestPlan fixtures; LF-T004 uses docs-local contract checks only.
