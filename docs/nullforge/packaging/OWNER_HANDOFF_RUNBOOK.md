# Owner Handoff Runbook

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T006
Status: Drafted for M6 audit

## Owner Posture

M6 can close only as a Windows packaging spike/readiness boundary. The owner should treat all M6 outputs as planning, inventory, gate, and handoff evidence. M6 is not a public release and is not installer, signing, updater, sidecar, or clean-machine install proof.

## Owner Review Steps

1. Review M6 audit reports for `PASS`, `HOLD`, or `REJECT`.
2. Review `docs/nullforge/packaging/PACKAGING_EVIDENCE_MANIFEST.md` for evidence boundaries.
3. Review `docs/nullforge/packaging/M6_STOP_GATE_CHECKLIST.md` before authorizing any later packaging command.
4. Review `docs/nullforge/packaging/TAURI_INSTALLER_SIGNING_UPDATER_DEPENDENCY_GATE_MATRIX.md` before dependency, Tauri config, installer, signing, updater, release, or sidecar work.
5. Inspect the Desktop return ZIP and SHA-256 from the final Codex block.
6. Decide at a later human gate whether to accept M6 audit PASS.

## Human Gate Options After M6 Audit

A later human gate may:

- accept M6 audit PASS as a packaging spike/readiness boundary;
- request repair for a bounded documentation or evidence issue;
- keep M7 paused;
- separately authorize a future scoped package/build experiment.

The human gate should not silently authorize public release, signing, updater, dependency changes, Tauri permission/config expansion, bridge expansion, sidecar/process expansion, private data, ES.zip, broker/live, AI/model behavior, or M7/MVP integration.

## Recommended Next Action After M6 PASS

Return to ChatGPT/human for M6 audit PASS review and human-gate decision. Keep M7 paused until explicit authorization after M6 acceptance.

## Non-Claims

M6 does not prove public release readiness, installer correctness, signing readiness, updater readiness, packaged Python sidecar behavior, clean-machine customer installability, product validation, user validation, legal/trademark clearance, data-license clearance, trading validity, financial advice safety, or M7 readiness.
