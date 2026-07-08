# M8V Customer-Grade UI Review Checklist

Use the local dev path:

`powershell
pnpm --dir apps/nullforge-desktop build
pnpm --dir apps/nullforge-desktop tauri dev
`

Review:

- The first screen reads as NullForge Workbench, not an internal milestone report.
- Rail navigation switches between Home, Data, Logic, Replay, Evidence, Engine, and Readiness.
- Pages have one clear job, one main status/action area, and concise readiness details.
- No product surface displays milestone IDs, ticket IDs, internal executor labels, demo language, or internal proof labels.
- Empty states explain missing workspace, run, evidence, or package capability without implementation-log language.
- Engine page primary action says Check ResearchCore Engine; command ID appears only in diagnostics.
- Low-glare slate is the default and the theme selector still changes colors.
- No page implies real dataset import, real evidence generation, package readiness, product validation, market edge, live trading, or financial advice.
