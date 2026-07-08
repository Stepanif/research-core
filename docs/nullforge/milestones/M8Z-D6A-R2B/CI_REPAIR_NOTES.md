# M8Z-D6A-R2B CI Repair Notes

## R1 Finding

R1 found that GitHub Actions failed with golden hash mismatches after installing newer unpinned dependency versions, while both `origin/main` and the PR head passed locally in CI-like source-path runs.

## Repair Decision

This package keeps `pyproject.toml` unchanged and adds a CI constraints file instead. The constraints are used only by `.github/workflows/research-ci.yml`.

## Constraints

Direct dependency pins:

- `pandas==3.0.1`
- `pyarrow==23.0.1`
- `pytest==9.0.2`
- `typer==0.24.1`

Narrow CLI transitive pins:

- `click==8.3.1`
- `rich==14.3.3`
- `shellingham==1.5.4`

## Non-Changes

No golden hashes, source files, tests, Tauri files, app files, `pyproject.toml`, package manifests, or lockfiles are changed by T001.
