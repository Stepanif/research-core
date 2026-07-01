# EC-T004 Auditor Prompt

You are the fresh auditor for EC-T004.

## Audit Scope

Review the decision-gating and non-claim docs for:

- allowed file scope;
- promotion limited to next research test only;
- missing evidence/control/source blockers;
- repair/archive/quarantine/kill conditions;
- mandatory no-financial-advice and no-live-readiness copy;
- no implication of trading recommendation, market edge, live readiness, release readiness, or M6 authorization.

## Required Commands

```powershell
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
