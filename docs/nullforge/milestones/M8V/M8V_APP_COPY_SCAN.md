# M8V App Copy Scan

Required app-source customer-facing copy scan:

`powershell
rg -n "M8U|M8T|M8S|M8R|M7|M6|M5|M4|M3|M2|MB-T|WB-T|milestone|ticket|Codex|owner review|owner dev|dev-command|proof boundary|proof register|demo|placeholder|synthetic proof|above-amateur" apps/nullforge-desktop/src/App.tsx apps/nullforge-desktop/src/styles.css
`

Result: PASS, no matches after the M8V app rewrite.

Unsafe claim-language scan:

`powershell
rg -n "validated|edge found|profitable|best strategy|trade-ready|guaranteed|winner|signal confirmed|AI-proven|ready for market|financial advice" apps/nullforge-desktop/src/App.tsx apps/nullforge-desktop/src/styles.css
`

Result: PASS, no matches after the M8V app rewrite.
