# PKG-T004 Auditor Prompt

Audit PKG-T004 against `TICKETS/PKG-T004/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- gate matrix exists and covers required stop conditions;
- Tauri config/capabilities and dependency files were not modified;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
