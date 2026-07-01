# PKG-T001 Auditor Prompt

Audit PKG-T001 against `TICKETS/PKG-T001/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- ticket scope stayed bounded;
- only PKG-T001 docs/plans/reports/audits were changed;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
