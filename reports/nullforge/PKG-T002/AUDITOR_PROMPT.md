# PKG-T002 Auditor Prompt

Audit PKG-T002 against `TICKETS/PKG-T002/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- inventory and generated-output policy files exist;
- JSON parse and read-only inventory checks are recorded;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
