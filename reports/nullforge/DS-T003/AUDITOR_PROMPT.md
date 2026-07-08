# DS-T003 Auditor Prompt

Audit DS-T003 for one verdict: PASS, HOLD, or REJECT.

Read:

- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_RECORD.md`
- `plans/nullforge/DS-T003/CONTEXT_BUNDLE.md`
- `plans/nullforge/DS-T003/PLAN.md`
- `reports/nullforge/DS-T003/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/DS-T003/CHANGED_FILES.md`
- `reports/nullforge/DS-T003/TEST_RESULTS.md`

Audit focus:

- Fixture is synthetic-only and deterministic.
- Manifest records provenance and non-claims.
- No full ES.zip, ES-derived, private/local data, dependency, Tauri permission, bridge/sidecar, or M3 work was introduced.
