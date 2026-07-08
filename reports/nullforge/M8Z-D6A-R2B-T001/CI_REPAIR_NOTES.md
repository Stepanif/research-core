# M8Z-D6A-R2B-T001 CI Repair Notes

## Change

- Added root `requirements-ci.txt` as the GitHub Actions `research-ci` constraints file.
- Updated `.github/workflows/research-ci.yml` install step to run `pip install -e .[dev] -c requirements-ci.txt`.

## Why

R1 triage showed GitHub Actions installed newer unpinned dependency versions and then failed golden fixture hashes, while local CI-like runs of both `origin/main` and PR head passed.

## Boundary

This is CI dependency determinism only. It does not change package requirements, engine behavior, app behavior, tests, golden snapshots, Tauri config, or product claims.
