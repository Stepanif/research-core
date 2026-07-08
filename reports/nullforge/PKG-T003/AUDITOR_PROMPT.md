# PKG-T003 Auditor Prompt

Audit PKG-T003 against `TICKETS/PKG-T003/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- command plan and stop-gate checklist exist;
- ticket did not run build/package/installer/Tauri build commands;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
