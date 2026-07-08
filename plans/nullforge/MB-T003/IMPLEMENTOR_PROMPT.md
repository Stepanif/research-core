# MB-T003 Implementor Prompt

Date: 2026-06-29

Create the M1.5 closeout handoff, acceptance, limitations/non-claims, reports, audit, and status/index updates. Stop at human gate before M2.

## Required Outputs

```text
docs/nullforge/milestones/M1.5/M1_5_HANDOFF.md
docs/nullforge/milestones/M1.5/M1_5_ACCEPTANCE.md
docs/nullforge/milestones/M1.5/M1_5_LIMITATIONS_AND_NON_CLAIMS.md
docs/nullforge/CURRENT_STATUS.md
docs/nullforge/SOURCE_INDEX.md
reports/nullforge/MB-T003/IMPLEMENTATION_REPORT.md
reports/nullforge/MB-T003/CHANGED_FILES.md
reports/nullforge/MB-T003/TEST_RESULTS.md
reports/nullforge/MB-T003/AUDITOR_PROMPT.md
audits/nullforge/MB-T003/AUDIT_REPORT.md
audits/nullforge/MB-T003/FINDINGS.md
audits/nullforge/MB-T003/REPAIR_PROMPT.md
```

## Rules

- Do not start M2.
- Do not generate Dataset Studio implementation.
- Do not authorize bridge/sidecar/workspace/data work.
- Keep draft corpus non-authoritative until human gate.
- Keep vault design memory/navigation only.
- Keep Graphify navigation/context only.
- Do not change dependencies.
- Do not import raw/private data or fixtures.
- Do not mutate an external vault.
- Do not execute Graphify.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record required docs/evidence checks only.
