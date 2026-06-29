# DCM-T002 Test Results

Date: 2026-06-29

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only DCM-T002 scoped docs, plans, reports, and audits were untracked. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files are DCM-T002 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No app, engine, root schema, test, fixture/data, dependency, package, CI, tool, bridge, sidecar, release, or M3 path appeared. |
| Map JSON validation | PASS | Map parsed with dataset id `nullforge-m2-synthetic-ohlcv-tiny`, provenance `SYNTHETIC_ONLY`, 8 capability entries, and statuses `YES,APPROXIMATE,NO`. |
| No-overclaim `rg` scan | PASS | Unsupported tick, bid/ask, corporate action, and trading-validity capabilities are marked `NO`; session/intraday assumptions are limited as `APPROXIMATE`; overall warnings include no ES.zip, ES-derived rows, private data, trading, or financial advice claims. |

## Skipped

- Runtime tests and dependency-backed schema validation: no runtime code or dependencies were added.
- App build: deferred to WB-T002 if app files change.