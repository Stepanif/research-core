# VLT-T002 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of VLT-T002 using:

- `plans/nullforge/VLT-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/VLT-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/VLT-T002/PLAN.md`
- `plans/nullforge/VLT-T002/ACCEPTANCE.md`
- `docs/nullforge/vault/VAULT_BASELINE_SCAFFOLD_PLAN.md`
- `docs/nullforge/vault/VAULT_NOTE_TEMPLATES.md`
- `docs/nullforge/vault/REPO_TO_VAULT_LINK_MAP.md`
- `reports/nullforge/VLT-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/VLT-T002/CHANGED_FILES.md`
- `reports/nullforge/VLT-T002/TEST_RESULTS.md`
- Extracted package `PROMPTS/VLT-T002/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for scaffold plan, templates, link map, design memory/navigation boundary, no external vault mutation, no raw data/secrets, no active source replacement, no forbidden files/actions, no implementation, no Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
