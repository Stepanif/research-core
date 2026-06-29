# DS-T003 Test Results

Date: 2026-06-29

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only DS-T003 scoped docs, manifest, plans, reports, and audits were untracked; CSV was ignored by the repo `*.csv` rule and required scoped force-add. |
| `git status --short --ignored --untracked-files=all fixtures/nullforge/m2` | PASS | Manifest was untracked and CSV was ignored as expected by global CSV ignore. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files are DS-T003 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check excluding DS-T003 fixture allowance | PASS | No app, engine, schema, data, dependency, package, CI, tool, bridge, sidecar, release, or M3 path appeared. |
| CSV/JSON validation | PASS | CSV parsed with 8 rows and columns `timestamp,open,high,low,close,volume`; manifest parsed with `source_kind=synthetic`, `row_count=8`, and dataset id `nullforge-m2-synthetic-ohlcv-tiny`. |
| Provenance/boundary `rg` scan | PASS | Fixture manifest and DS-T003 artifacts state synthetic provenance and no ES.zip, ES-derived, private/local, broker, workspace, Tauri, bridge, sidecar, dependency, or M3 expansion. |

## Notes

The fixture CSV is intentionally committed with `git add -f` because the repository globally ignores `*.csv`. DS-T003 is the scoped ticket that authorizes this synthetic CSV fixture only.