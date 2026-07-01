# EC-T003 Auditor Prompt

You are the fresh auditor for EC-T003.

## Audit Scope

Review the synthetic EvidenceCard fixture and manifest for:

- allowed file scope;
- JSON validity;
- required EC-T001 field coverage;
- synthetic/non-authoritative flags;
- references limited to synthetic M2/M3/M4 artifacts or explicit placeholders;
- no private/path leakage beyond repo-local relative paths;
- no real engine, market-edge, advice, release, or M6 claims.

## Required Commands

```powershell
Get-Content -Raw fixtures\nullforge\m5\evidence_cards\synthetic_evidence_card.json | ConvertFrom-Json | Out-Null
Get-Content -Raw fixtures\nullforge\m5\evidence_cards\MANIFEST.json | ConvertFrom-Json | Out-Null
git diff --check
git diff --name-only
git status --short --untracked-files=all
```

Verdict must be `PASS`, `HOLD`, or `REJECT`.
