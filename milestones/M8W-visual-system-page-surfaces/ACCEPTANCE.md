# M8W Acceptance

M8W can pass only if:

- app build passes;
- app-source internal-label scan has no customer-facing matches;
- app-source unsafe-claim scan has no matches;
- app-source fake-preview provider/content scan has no matches;
- theme behavior remains React/CSS/localStorage only;
- default theme remains non-white and low-glare;
- Engine page preserves only the existing constrained bridge smoke action;
- source-of-truth docs record this as UI/content/design polish only;
- return ZIP and checksum are created;
- app is opened for owner review after commit and ZIP creation.
