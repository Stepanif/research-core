# LF-T002 Test Results

Date: 2026-06-30

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only LF-T002 scoped docs, plans, reports, and audits were present before commit. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files were LF-T002 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No unauthorized `src/`, `tests/`, `schemas/`, `.github/`, package, dependency, app/Tauri, bridge, sidecar, engine-internal, fixture/data, release, or M4 path appeared. |
| Contract keyword scan | PASS | Contract includes compiler validation, PASS/HOLD/REJECT, no-leakage, known-at timing, DatasetCapabilityMap, failure codes, generated logic non-claim, compile-pass non-claim, ES.zip/private-data exclusion, and M4 non-authorization language. |

## Skipped

- Runtime tests: LF-T002 adds no runtime compiler code.
- App build: LF-T002 adds no app/frontend changes.
- Schema parse: LF-T002 adds no JSON/YAML schema.
