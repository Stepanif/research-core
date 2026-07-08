# WB-T005 Auditor Prompt

You are the fresh auditor for WB-T005.

## Audit Scope

Review the frontend diff for:

- allowed file scope;
- static/read-only behavior;
- EvidenceCard identity/status, traceability, panels, replay links, limitations, non-claims, and decision state;
- preservation of existing M2/M3/M4 surfaces as practical;
- no dependency, Tauri permission, bridge, sidecar, engine, data, release, or M6 changes.

## Required Commands

```powershell
pnpm --dir apps\nullforge-desktop build
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
