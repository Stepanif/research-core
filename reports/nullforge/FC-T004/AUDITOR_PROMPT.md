# FC-T004 Auditor Prompt

Date: 2026-06-29

Perform a fresh audit of FC-T004 using:

- `plans/nullforge/FC-T004/CONTEXT_BUNDLE.md`
- `plans/nullforge/FC-T004/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/FC-T004/PLAN.md`
- `plans/nullforge/FC-T004/ACCEPTANCE.md`
- `docs/nullforge/blueprint/m1_5_full_corpus_drafts/README.md`
- `docs/nullforge/blueprint/m1_5_full_corpus_drafts/VOLUME_00_NORTH_STAR_AND_BUILD_DOCTRINE.md` through `VOLUME_14_REFRESHED_ROADMAP_MILESTONES_TICKETS.md`
- `reports/nullforge/FC-T004/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/FC-T004/CHANGED_FILES.md`
- `reports/nullforge/FC-T004/TEST_RESULTS.md`
- Extracted package `PROMPTS/FC-T004/03_AUDITOR_REQUIREMENTS.md`

Return exactly one status: `PASS`, `HOLD`, or `REJECT`.

Audit for required draft files, authority markers, source-truth preservation, non-implementation, no forbidden files/actions, no edits to existing Volume 00-07 source, no data/vault/Graphify/runtime/dependency/CI/release/AI/broker/M2 work, and correct human gate handling.
