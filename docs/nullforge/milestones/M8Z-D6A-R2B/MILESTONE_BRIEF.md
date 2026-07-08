# M8Z-D6A-R2B Milestone Brief

## Purpose

M8Z-D6A-R2B is a bounded deterministic CI repair package before merge. It exists only to stabilize the GitHub Actions `research-ci` dependency environment for PR #1 after R1 triage classified the failure as likely CI environment/dependency nondeterminism.

## Scope

Authorized work:

- Add CI-only constraints for the existing Python test/runtime dependency boundary.
- Update the `research-ci` install step to consume those constraints.
- Verify local tests and GitHub checks.
- If all gates pass, perform guarded merge and safe local cleanup.

Out of scope:

- UI implementation.
- M9/private alpha.
- Golden hash updates.
- Engine/source behavior changes.
- Tauri config/capability/permission changes.
- Dependency broadening.
- Release, tag, deploy, packaging, signing, updater, product-validation, trading-validity, or financial-advice claims.

## Current Gate

T001 must PASS before T002 can merge or clean up branches.
