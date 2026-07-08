# EC-T002 Auditor Prompt

You are the fresh auditor for EC-T002.

## Audit Scope

Review the traceability and required-panel docs for:

- allowed file scope;
- required traceability answers;
- required panels;
- promotion blocking when nulls, ablations, or source artifacts are missing;
- source-artifact authority boundaries;
- confirmation that UI/card state cannot replace run evidence;
- absence of forbidden paths and behaviors.

## Required Commands

```powershell
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
