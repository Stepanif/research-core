# M8Z-D6A-R2B-T001 Acceptance

T001 can PASS only if all of the following hold:

- Scope stayed limited to CI/dependency determinism docs/files.
- No golden hashes were updated.
- No app, source engine, tests, Tauri, package-lock, or pyproject behavior was changed.
- Dependencies were constrained for CI only and not broadened.
- Local checks passed or limitations were precisely recorded.
- The PR branch was pushed normally without force push.
- GitHub Actions reran or a rerun was requested.

Expected repair behavior:

- `research-ci` installs with `pip install -e .[dev] -c requirements-ci.txt`.
- The constraints file pins the R1 known-passing dependency versions.
