# DS-T002 Test Results

Date: 2026-06-29

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only DS-T002 scoped docs, plans, reports, and audits were untracked. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files are DS-T002 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No app, engine, schema, test, fixture, data, dependency, package, CI, tool, bridge, sidecar, release, or M3 path appeared. |
| Scope `rg` scan | PASS | Policy and DS-T002 artifacts include ES.zip/private-data exclusion, synthetic fixture requirements, quarantine rule, and Tauri/bridge/sidecar/M3 non-authorization language. |

## Skipped

- Fixture/data creation: forbidden in DS-T002 and deferred to DS-T003.
- App/build/runtime commands: not relevant to docs-only DS-T002.