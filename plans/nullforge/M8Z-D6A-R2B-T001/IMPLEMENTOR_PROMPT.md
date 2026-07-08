# M8Z-D6A-R2B-T001 Implementor Prompt

Implement only the deterministic CI dependency repair:

1. Add a root `requirements-ci.txt` constraints file with R1 passing direct dependency pins.
2. Add narrow CLI transitive pins for the existing Typer CLI boundary.
3. Update `.github/workflows/research-ci.yml` so only the `research-ci` install step uses the constraints file.
4. Do not update golden hashes, source code, tests, app code, Tauri config, package manifests, or lockfiles.
5. Run and record local checks.
6. Prepare T001 audit for PASS/HOLD/REJECT.
