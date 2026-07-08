# PKG-T006 Auditor Prompt

Audit PKG-T006 against `TICKETS/PKG-T006/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- evidence manifest, Desktop return ZIP contract, and owner handoff runbook exist;
- ZIP contract includes required contents/exclusions;
- no final ZIP was created by this ticket;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
