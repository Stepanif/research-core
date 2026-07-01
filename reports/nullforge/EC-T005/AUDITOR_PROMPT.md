# EC-T005 Auditor Prompt

You are the fresh auditor for EC-T005.

## Audit Scope

Review the validation dry-run and interpretation checklist docs for:

- allowed file scope;
- required fields, controls, limitations, decision gating, traceability, and non-claim checks;
- separation of Visual Replay explanation from aggregate evidence/audit;
- no actual user validation or product validation claim;
- synthetic-only and non-runtime boundary;
- no forbidden paths and behaviors.

## Required Commands

```powershell
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
