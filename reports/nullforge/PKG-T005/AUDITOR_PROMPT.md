# PKG-T005 Auditor Prompt

Audit PKG-T005 against `TICKETS/PKG-T005/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- sidecar/process decision record exists;
- no Rust/app/Tauri/dependency/bridge/sidecar implementation files were modified;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
