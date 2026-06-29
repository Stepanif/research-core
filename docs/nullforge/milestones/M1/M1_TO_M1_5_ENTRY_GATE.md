# M1 To M1.5 Entry Gate

## Target Milestone

```text
M1.5 - Full Corpus Expansion + Obsidian Vault Baseline
```

## Nature Of M1.5

M1.5 is:

- planning;
- source crosswalk;
- gap analysis;
- corpus expansion;
- context/navigation design;
- vault baseline design/setup;
- repo-import planning;
- audit and human-gate work.

M1.5 is not:

- M2 feature implementation;
- Tauri expansion;
- bridge expansion;
- sidecar work;
- workspace implementation;
- dataset import;
- Logic Factory;
- Visual Replay;
- Evidence Cards;
- packaging/release.

## Entry Prerequisites

- [ ] MB-T002 local role-loop completed.
- [ ] MB-T002 fresh audit returned `PASS`.
- [ ] Human accepted M1 closeout.
- [ ] Human approved M1.5 planning/context work.
- [ ] No unresolved source-of-truth conflict.
- [ ] M2 remains paused.
- [ ] Existing Volumes 0-7 remain active inherited planning sources.
- [ ] Corpus expansion is additive/crosswalked, not a destructive restart.
- [ ] Vault authority boundary is accepted.

## Authority Model

```text
Repo = executable truth + canonical current docs
Vault = design memory + human navigation
Graphify = context/navigation
Chat = scratch unless promoted
Archive = memory without authority
Quarantine = unresolved material without governance power
```

The vault must not silently become:

- current status authority;
- implementation authority;
- ticket authority;
- audit authority;
- engine truth;
- raw ES.zip data store;
- secret store;
- unreviewed-output promotion surface.

## Corpus Rule

The full corpus expansion must:

- crosswalk existing Volumes 0-7;
- identify `KEEP`, `REPAIR`, `EXPAND`, `SPLIT`, and `DEFER` decisions;
- preserve accepted doctrine and audit boundaries;
- add missing build-system/product architecture volumes;
- avoid duplicate competing current volumes;
- produce a generation order and import plan;
- remain draft until audited repo import.

## Proposed M1.5 Outcome States

```text
APPROVE_M1_5
APPROVE_M1_5_WITH_CARRYFORWARD
HOLD_FOR_M1_REPAIR
REJECT_M1_CLOSEOUT
```

Recommended outcome if MB-T002 passes:

```text
APPROVE_M1_5_WITH_CARRYFORWARD
```

Carryforward includes:

- no screenshot/click proof;
- no runtime non-empty artifact proof;
- no general bridge;
- no workspace;
- no dataset import;
- no sidecar/package proof;
- no user/release validation.

These do not block a planning/context milestone, but remain closed for implementation/release claims.

## Exact Next Artifact

After human approval, generate:

```text
NullForge_Prompt_For_M1_5_Full_Corpus_Expansion_And_Obsidian_Vault_Baseline_v0_1.md
```

That prompt should request a downloadable milestone package containing:

- full-corpus gap audit;
- Volumes 0-7 crosswalk;
- 15-volume map and generation order;
- expanded-volume prompt index;
- Obsidian vault architecture;
- vault/repo mirror policy;
- vault import/link plan;
- Graphify integration boundary;
- repo import/audit tickets;
- M1.5 milestone handoff and audit prompt.

It must not generate product implementation code or start M2.
