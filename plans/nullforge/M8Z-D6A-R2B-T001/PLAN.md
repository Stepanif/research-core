# M8Z-D6A-R2B-T001 Plan

## Role Loop

Context Curator:

- Confirm branch, pre-repair head, PR state, and R1 evidence.
- Inspect `research-ci` workflow and dependency evidence.

Planner:

- Use the narrow constraints-file repair path.
- Keep `pyproject.toml`, source, tests, goldens, app code, and Tauri files untouched.

Implementor:

- Add `requirements-ci.txt` at repo root with the R1 passing dependency pins.
- Update only the `research-ci` install step to use `-c requirements-ci.txt`.
- Record milestone and repair notes.

Auditor:

- Verify changed files are within scope.
- Verify no golden/source/app/Tauri files changed.
- Run requested local checks as available.
- Confirm push is normal, not force push, before T002.

## T002 Dependency

T002 can start only after T001 audit is `PASS`, the branch is pushed normally, and GitHub checks are green.
