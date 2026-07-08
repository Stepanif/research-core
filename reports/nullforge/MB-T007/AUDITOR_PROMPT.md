# MB-T007 Auditor Prompt

You are the fresh auditor for MB-T007.

## Audit Scope

Review M5 closeout for:

- allowed file scope;
- all M5 ticket results recorded;
- M5 proof and limitations summarized;
- non-claims present;
- status/source index wording;
- M6 paused;
- no forbidden paths or behaviors.

## Required Commands

```powershell
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
