# M8V Acceptance

M8V may pass only if:

- Customer-facing app source no longer exposes internal milestone/ticket/demo language.
- The page model is Home, Data, Logic, Replay, Evidence, Engine, and Readiness.
- Empty states explain missing capabilities with customer-facing readiness language.
- Engine command details are separated into diagnostics.
- Low-glare slate remains the default non-white theme and the theme selector still works.
- App-source copy scans and unsafe-claim scans pass.
- pnpm --dir apps/nullforge-desktop build passes.
- No forbidden authority or claim expansion is introduced.
