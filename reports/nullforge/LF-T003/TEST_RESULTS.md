# LF-T003 Test Results

Date: 2026-06-30

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only LF-T003 scoped docs, fixtures, plans, reports, and audits were present before commit. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files were LF-T003 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No unauthorized `src/`, `tests/`, `schemas/`, `.github/`, package, dependency, app/Tauri, bridge, sidecar, engine-internal, ES.zip/private-data, release, or M4 path appeared. |
| JSON parse check | PASS | All three LogicCard fixture JSON files parsed successfully. |
| Fixture keyword scan | PASS | Fixture pack includes handwritten/synthetic/non-claim boundaries, expected `COMPILE_PASS`, `COMPILE_HOLD`, `COMPILE_REJECT`, no generated logic, no ES.zip/private data, and M4 non-authorization language. |

## Skipped

- Runtime compiler tests: LF-T003 adds no runtime compiler code.
- App build: LF-T003 adds no app/frontend changes.
- Schema validation: no formal JSON schema exists for LogicCards in M3; LF-T003 uses docs-local contract checks only.
