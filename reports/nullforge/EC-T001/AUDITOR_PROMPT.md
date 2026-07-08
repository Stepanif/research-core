# EC-T001 Auditor Prompt

You are the fresh auditor for EC-T001.

## Audit Scope

Review the EvidenceCard contract ticket for:

- allowed file scope;
- required field groups;
- required statuses and gates;
- traceability to M2/M3/M4 without real engine proof claims;
- non-advice, non-edge, non-real-engine, non-release, and M6-paused language;
- absence of forbidden paths and behaviors.

## Required Commands

```powershell
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
