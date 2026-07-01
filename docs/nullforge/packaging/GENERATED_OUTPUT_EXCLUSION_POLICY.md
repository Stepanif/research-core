# Generated Output Exclusion Policy

Date: 2026-07-01
Milestone: M6 - Windows Packaging Spike
Ticket: PKG-T002
Status: Drafted for M6 audit

## Policy

Generated build, package, installer, cache, dependency, and temporary outputs must not be staged or committed during M6. If any M6 check creates generated outputs, the ticket must verify they are ignored or remove them before commit. If safe exclusion cannot be proven, stop and return HOLD.

## Existing Ignored Paths

`apps/nullforge-desktop/.gitignore` currently excludes:

```text
node_modules/
dist/
src-tauri/target/
src-tauri/gen/
```

These exclusions cover dependency installs, frontend build output, Rust/Tauri build output, and Tauri generated files for the existing app-local scaffold.

## Additional M6 Exclusion Rules

The following must not be committed during M6:

- Windows installer artifacts, including `.msi`, `.exe`, `.msix`, `.appx`, `.zip`, `.7z`, `.tar`, and `.gz` build/package outputs;
- signing material, including `.pfx`, `.p12`, `.pem`, `.key`, certificates, private keys, and secrets;
- updater feeds or release manifests;
- generated screenshots, logs, temporary build folders, cache folders, and package staging folders unless explicitly documented as non-generated text evidence and accepted by audit;
- Desktop return ZIP working directories and ZIP files;
- private/raw data, ES.zip, or ES-derived fixtures.

## Commit Gate

Before every M6 commit, run:

```text
git status --short --untracked-files=all
git diff --name-only
git diff --check
```

Also run a forbidden-path diff scan for package manifests, lockfiles, Tauri config/capabilities, app code, bridge/sidecar code, engine source, schemas, tests, fixtures, CI, generated-reference paths, and dependency files. If generated outputs appear in status, do not commit until the output is proven ignored or removed.

## Non-Proof

This policy is not an installer proof, signing proof, updater proof, release proof, clean-machine install proof, or M7/MVP integration proof.
