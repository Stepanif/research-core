# Desktop Return ZIP Contract

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T006
Status: Drafted for M6 audit

## Purpose

At M6 completion or blocking stop, Codex must create a Desktop return ZIP for local handoff. The ZIP is generated output and must not be committed to the repo.

## Output Location

```text
C:\Users\Filip\Desktop\NullForge_Codex_Returns\
```

Expected PASS-state prefix:

```text
M6_AUDIT_PASS_HUMAN_GATE_PENDING_<timestamp>.zip
```

## Required Contents

The return ZIP should include:

- `RETURN_SUMMARY.md`;
- `GIT_STATUS.txt`;
- `GIT_LOG_LAST_30.txt`;
- `DIFF_STAT_FROM_BASE.txt`;
- `CHANGED_FILES_FROM_BASE.txt`;
- relevant `docs/nullforge/CURRENT_STATUS.md`;
- relevant `docs/nullforge/SOURCE_INDEX.md`;
- relevant `docs/nullforge/milestones/M6/`;
- relevant `docs/nullforge/packaging/`;
- relevant `plans/nullforge/{PKG-T001,PKG-T002,PKG-T003,PKG-T004,PKG-T005,PKG-T006,MB-T008}/`;
- relevant `reports/nullforge/{PKG-T001,PKG-T002,PKG-T003,PKG-T004,PKG-T005,PKG-T006,MB-T008}/`;
- relevant `audits/nullforge/{PKG-T001,PKG-T002,PKG-T003,PKG-T004,PKG-T005,PKG-T006,MB-T008}/`.

## Required Exclusions

The return ZIP must exclude:

- `node_modules/`;
- `dist/`;
- `src-tauri/target/`;
- `src-tauri/gen/`;
- `.venv/` and `.venv-qa-t005/`;
- `ES.zip`;
- private/raw datasets;
- Downloads packages;
- Desktop packages except the generated return ZIP itself;
- `.env` and secrets;
- installer/build artifacts;
- `.msi`, installer `.exe`, `.appinstaller`, `.sig`, `.pfx`, `.p12`, `.key`, certificates, and signing material.

## Required Return Evidence

The final Codex return block must include:

- Desktop return ZIP path;
- Desktop return ZIP SHA-256;
- clean or exact `git status --short`;
- `git diff --stat task/M5-evidencecard-proof...HEAD`.

## Non-Proof

The Desktop return ZIP is a local handoff archive, not a public release, installer, signed package, updater feed, product artifact, or M7/MVP integration artifact.
