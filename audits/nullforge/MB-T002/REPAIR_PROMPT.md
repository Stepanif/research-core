# MB-T002 Repair Prompt

Verdict: `PASS`

No repair is required for MB-T002.

Use this prompt only if later drift is found before human closeout:

```text
You are the bounded repair implementor for MB-T002.

Repair only documentation/evidence drift inside the MB-T002 allowed paths. Do not change app code, engine code, dependencies, package files, Tauri capabilities, schemas, tests, fixtures, generated references, CI, release files, runtime evidence, M1.5 generated content, or M2 artifacts.

Preserve:
- DA-T003 historical HOLD;
- DA-T003-RESUME as separate resumed PASS evidence;
- M1 as narrow desktop shell + fixed engine.cli_help_smoke + read-only returned-artifact display proof;
- M1.5 as future planning/context work only after human approval;
- M2 paused;
- repo-local evidence as source truth.

After any lawful docs-only repair, write MB-T002 repair reports and request a fresh independent re-audit.
```
