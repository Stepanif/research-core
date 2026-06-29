# DCM-T001 Test Results

Date: 2026-06-29

## Commands

| Command | Result | Notes |
|---|---:|---|
| `git status --short --untracked-files=all` | PASS | Only DCM-T001 scoped docs, plans, reports, and audits were untracked. |
| `git diff --name-only` | PASS | No tracked diff before staging; new files are DCM-T001 scoped. |
| `git diff --check` | PASS | No whitespace errors. |
| Forbidden-path diff check | PASS | No app, engine, root schema, test, fixture/data, dependency, package, CI, tool, bridge, sidecar, release, or M3 path appeared. |
| Docs-local schema JSON parse | PASS | `M2_DATASET_CAPABILITY_MAP_SCHEMA.json` parsed and title resolved to `NullForge M2 DatasetCapabilityMap`. |
| Status/boundary `rg` scan | PASS | Contract/schema and artifacts include YES, NO, APPROXIMATE, AMBIGUOUS, REQUIRES_CONFIRMATION, QUARANTINE, no-overclaim, and ES.zip/private/Tauri/bridge/sidecar/M3 non-authorization language. |

## Skipped

- Capability map output generation: deferred to DCM-T002.
- Runtime tests: no runtime code was added by DCM-T001.