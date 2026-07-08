# LF-T005 Test Results

Date: 2026-06-30

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only LF-T005 scoped docs, control fixture, plans, reports, and audits were present before commit. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files were LF-T005 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No unauthorized `src/`, `tests/`, `schemas/`, `.github/`, package, dependency, app/Tauri, bridge, sidecar, engine-internal, ES.zip/private-data, release, or M4 path appeared. |
| JSON parse check | PASS | Required-controls JSON fixture parsed successfully. |
| Control keyword scan | PASS | Policy and fixture include nulls, ablations, declared-only/not-run status, no engine run, no evidence, no ES.zip/private data, and M4 non-authorization language. |

## Skipped

- Control execution: forbidden for LF-T005.
- Runtime compiler tests: LF-T005 adds no runtime compiler/control code.
- Engine/backtest commands: forbidden for LF-T005.
- App build: LF-T005 adds no app/frontend changes.
- Schema validation: no formal JSON schema exists for M3 controls; LF-T005 uses docs-local contract checks only.
