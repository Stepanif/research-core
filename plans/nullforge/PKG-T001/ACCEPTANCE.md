# PKG-T001 Acceptance

Date: 2026-07-01
Ticket: PKG-T001

PKG-T001 may pass only if:

- `docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md` exists.
- The document states M6 is a Windows packaging spike/readiness boundary, not a public release or installer proof.
- Threats and stop conditions cover dependency changes, Tauri permission/config expansion, bridge expansion, sidecar/process expansion, installer/signing/updater/public release work, generated build output commits, private/raw data, ES.zip, AI/model behavior, broker/live behavior, and M7/MVP integration.
- Required plan/report/audit files exist.
- Git checks show no forbidden paths changed.
- M7 remains paused.
