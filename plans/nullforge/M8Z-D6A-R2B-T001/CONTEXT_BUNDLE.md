# M8Z-D6A-R2B-T001 Context Bundle

## Objective

Repair the PR #1 `research-ci` environment determinism issue before any merge or branch cleanup.

## Starting State

- Branch: `docs/M8Z-D6A-design-authority-import`
- Expected pre-repair head: `a5c6f5ff6dccf2fddc70bc920babab2689db8789`
- PR: https://github.com/Stepanif/research-core/pull/1
- R1 classification: `D  CI environment/nondeterminism issue likely`
- R1 recommendation: `R2B  Golden hash deterministic-env repair package before merge`

## Evidence Inputs

- R1 return ZIP: `M8Z-D6A-R1_CI_GATE_TRIAGE_RETURN_20260708_153046.zip`
- R1 CI evidence showed GitHub Actions installed newer unpinned dependencies:
  - `pandas-3.0.3`
  - `pyarrow-24.0.0`
  - `pytest-9.1.1`
  - `typer-0.26.8`
- R1 local passing evidence used:
  - `pandas==3.0.1`
  - `pyarrow==23.0.1`
  - `pytest==9.0.2`
  - `typer==0.24.1`
  - `click==8.3.1`
  - `rich==14.3.3`
  - `shellingham==1.5.4`

## Scope

Allowed repair files:

- `.github/workflows/research-ci.yml`
- `requirements-ci.txt`

Required role-loop artifacts:

- `plans/nullforge/M8Z-D6A-R2B-T001/`
- `reports/nullforge/M8Z-D6A-R2B-T001/`
- `audits/nullforge/M8Z-D6A-R2B-T001/`
- `docs/nullforge/milestones/M8Z-D6A-R2B/`

Forbidden changes remain unchanged: no golden updates, no engine/source behavior changes, no app/UI implementation, no Tauri config changes, no dependency broadening, no releases, and no branch cleanup before green checks.
