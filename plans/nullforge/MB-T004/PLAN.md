# MB-T004 Plan

Date: 2026-06-29
Ticket: MB-T004 - M2 Dataset Studio proof handoff, audit, and M3 hold

## Purpose

Close M2 with an audited handoff that documents the narrow Dataset Studio fixture + DatasetCapabilityMap proof, keeps limitations visible, and leaves M3 paused pending human gate.

## Source Context Used

- MB-T004 context bundle and manifest.
- M2 package milestone brief, ticket queue, milestone acceptance, audit prompt, and human gate triggers.
- Completed DS-T001, DS-T002, DS-T003, DCM-T001, DCM-T002, and WB-T002 artifacts and audits.
- Current status and source index.

## Scope

Allowed files:

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/milestones/M2/**
- plans/nullforge/MB-T004/**
- reports/nullforge/MB-T004/**
- audits/nullforge/MB-T004/**

## Forbidden Actions

- Real/private data, ES.zip import, or ES-derived fixture commit.
- Tauri permission/capability expansion.
- Bridge command expansion or sidecar/process expansion.
- New dependencies or package-manager changes.
- App, engine, root schema, root test, CI, release, broker/live, AI/model, or M3 implementation work.
- Human acceptance overclaim; MB-T004 may mark audit PASS and human gate pending only.

## Likely Files Changed

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/milestones/M2/M2_HANDOFF.md
- docs/nullforge/milestones/M2/M2_ACCEPTANCE.md
- docs/nullforge/milestones/M2/M2_EVIDENCE_MATRIX.md
- docs/nullforge/milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md
- plans/reports/audits/nullforge/MB-T004/**

## Steps

1. Create MB-T004 context, plan, acceptance, and implementor prompt.
2. Create M2 handoff, acceptance, evidence matrix, and limitations/non-claims docs.
3. Update CURRENT_STATUS and SOURCE_INDEX for M2 audit PASS / human gate pending / M3 paused.
4. Create MB-T004 implementation report, changed-files report, test-results report, and auditor prompt.
5. Run required docs/diff/scope checks.
6. Complete fresh MB-T004 audit with PASS/HOLD/REJECT.
7. Commit only after PASS and staged diff review.

## Tests And Checks Required

- git status --short --untracked-files=all
- git diff --name-only
- git diff --check
- forbidden path diff check
- rg scans for M2 PASS, M3 paused, synthetic-only, no ES.zip/private data, and no Tauri/bridge/sidecar/dependency expansion
- staged diff name/check/forbidden review

## Security, Privacy, Data, And File Access Considerations

MB-T004 is docs/evidence closeout only. It must preserve that M2 used a synthetic-only tiny fixture, no full/raw/private data, no ES.zip, no ES-derived rows, no file/workspace permission expansion, and no runtime data import. It must keep the DCM and UI claims non-advisory.

## Rollback Or Repair Route

If audit finds wording drift or missing artifacts, repair only docs/plans/reports/audits within MB-T004 scope. If repair requires forbidden implementation/data/permission/dependency/M3 work, stop with HOLD and human gate.

## Human Gate Triggers

M2 audit PASS still requires human acceptance before downstream package generation. M3 remains paused unless a later explicit prompt authorizes package generation, and M3 implementation remains unauthorized.

Ready for implementor: YES
