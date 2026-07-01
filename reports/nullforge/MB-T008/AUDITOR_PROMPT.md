# MB-T008 Auditor Prompt

Audit MB-T008 against `TICKETS/MB-T008/03_AUDITOR_REQUIREMENTS.md`.

Required checks:

- required plan/report/audit files exist;
- status and source index record M6 audit PASS with human gate pending;
- M6 milestone closeout docs exist;
- all M6 ticket audits are PASS;
- forbidden app/package/Tauri/bridge/sidecar/dependency/generated-output/private-data/M7 paths were not changed;
- M7 remains paused.

Return PASS, HOLD, or REJECT.
