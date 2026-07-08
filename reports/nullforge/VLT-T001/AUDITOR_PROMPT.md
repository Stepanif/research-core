# VLT-T001 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of VLT-T001 using:

- `plans/nullforge/VLT-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/VLT-T001/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/VLT-T001/PLAN.md`
- `plans/nullforge/VLT-T001/ACCEPTANCE.md`
- `docs/nullforge/vault/VAULT_AUTHORITY_BOUNDARY.md`
- `docs/nullforge/vault/VAULT_ARCHITECTURE.md`
- `reports/nullforge/VLT-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/VLT-T001/CHANGED_FILES.md`
- `reports/nullforge/VLT-T001/TEST_RESULTS.md`
- Extracted package `PROMPTS/VLT-T001/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for vault authority boundary, repo-truth preservation, no raw data/secrets/current-status authority in vault docs, no external vault mutation, no forbidden files/actions, no implementation, no data/vault/Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
