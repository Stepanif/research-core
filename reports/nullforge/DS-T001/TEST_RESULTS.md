# DS-T001 Test Results

Date: 2026-06-29

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only DS-T001 scoped docs, plans, reports, and audits were untracked. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files are DS-T001 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No app, engine, schema, test, fixture, data, dependency, package, CI, tool, bridge, sidecar, release, or M3 path appeared. |
| Scope `rg` scan | PASS | Contract and DS-T001 artifacts include manifest fields, synthetic-only provenance, and ES.zip/private/Tauri/bridge/sidecar/M3 non-authorization language. |

## Skipped

- App/build/runtime commands: not relevant to docs-only DS-T001.
- Data/fixture generation: deferred to later scoped tickets.