import type { PageId, StatusTone } from "./appModel";

export type WorkCard = {
  label: string;
  title: string;
  status: string;
  tone: StatusTone;
  detail: string;
  action: string;
  disabled?: boolean;
  target?: PageId;
  intent?: "engine-check";
};

export type LogicNode = {
  label: string;
  status: string;
};

export const homeCards: WorkCard[] = [
  {
    label: "01",
    title: "Workspace state",
    status: "Needs setup",
    tone: "blocked",
    detail: "Data, logic, replay, and evidence remain closed until a local workspace exists.",
    action: "Workspace required",
    disabled: true
  },
  {
    label: "02",
    title: "ResearchCore Engine",
    status: "Engine check available",
    tone: "available",
    detail: "The constrained availability check remains reachable from the Engine page.",
    action: "Open engine",
    target: "engine"
  },
  {
    label: "03",
    title: "Readiness map",
    status: "Local preview",
    tone: "neutral",
    detail: "The readiness page shows what is available now and what remains closed.",
    action: "Open readiness",
    target: "readiness"
  }
];

export const dataCards: WorkCard[] = [
  {
    label: "D1",
    title: "Workspace setup",
    status: "Needs setup",
    tone: "blocked",
    detail: "Dataset intake starts only after workspace access is connected.",
    action: "Workspace required",
    disabled: true
  },
  {
    label: "D2",
    title: "Dataset intake",
    status: "Waiting for data",
    tone: "pending",
    detail: "File selection, scanning, import, and mutation are outside this shell.",
    action: "Not connected",
    disabled: true
  },
  {
    label: "D3",
    title: "Capability map",
    status: "Waiting for data",
    tone: "pending",
    detail: "Capabilities should come from accepted dataset metadata after intake exists.",
    action: "Review readiness",
    target: "readiness"
  }
];

export const logicCards: WorkCard[] = [
  {
    label: "L1",
    title: "Logic library",
    status: "Empty",
    tone: "neutral",
    detail: "No research idea has been created in this shell.",
    action: "Logic setup unavailable",
    disabled: true
  },
  {
    label: "L2",
    title: "Compiler path",
    status: "Not connected",
    tone: "blocked",
    detail: "Compile, test-plan, and runtime actions are not exposed.",
    action: "Not connected",
    disabled: true
  },
  {
    label: "L3",
    title: "Controls",
    status: "Evidence pending",
    tone: "pending",
    detail: "Nulls, ablations, and limitations remain required before interpretation.",
    action: "Open evidence",
    target: "evidence"
  }
];

export const replayCards: WorkCard[] = [
  {
    label: "R1",
    title: "Replay sessions",
    status: "Waiting for artifacts",
    tone: "pending",
    detail: "No run artifacts are available for replay inspection.",
    action: "Artifacts required",
    disabled: true
  },
  {
    label: "R2",
    title: "Timeline viewer",
    status: "Not connected",
    tone: "blocked",
    detail: "Timeline loading and artifact selection remain closed until runs exist.",
    action: "Not connected",
    disabled: true
  },
  {
    label: "R3",
    title: "Evidence handoff",
    status: "Local preview",
    tone: "neutral",
    detail: "A replay can explain one case. Evidence review still needs aggregate support.",
    action: "Open evidence",
    target: "evidence"
  }
];

export const evidenceCards: WorkCard[] = [
  {
    label: "E1",
    title: "Evidence cards",
    status: "Evidence pending",
    tone: "pending",
    detail: "No evidence card exists because no real run output is connected.",
    action: "Artifacts required",
    disabled: true
  },
  {
    label: "E2",
    title: "Requirements",
    status: "Waiting for artifacts",
    tone: "pending",
    detail: "Aggregate results, controls, limitations, and audit state must be present before decisions.",
    action: "Review readiness",
    target: "readiness"
  },
  {
    label: "E3",
    title: "Decision states",
    status: "Local preview",
    tone: "neutral",
    detail: "Continue testing, repair, archive, and quarantine remain workflow states.",
    action: "Keep closed",
    disabled: true
  }
];

export const readinessCards: WorkCard[] = [
  {
    label: "P1",
    title: "Local preview build",
    status: "Ready",
    tone: "ready",
    detail: "Navigation, appearance, page surfaces, and the engine check can be reviewed locally.",
    action: "Current state shown",
    disabled: true
  },
  {
    label: "P2",
    title: "Desktop package",
    status: "No package yet",
    tone: "pending",
    detail: "No packaged executable, installer, signing, or updater exists.",
    action: "Package unavailable",
    disabled: true
  },
  {
    label: "P3",
    title: "Connected workspace",
    status: "Needs setup",
    tone: "blocked",
    detail: "Workspace selection, file access, and dataset import are not connected.",
    action: "Workspace required",
    disabled: true
  }
];

export const engineScopeCards: WorkCard[] = [
  {
    label: "G1",
    title: "Availability check",
    status: "Engine check available",
    tone: "available",
    detail: "The check can confirm local help-surface reachability only.",
    action: "Run check",
    intent: "engine-check"
  },
  {
    label: "G2",
    title: "Research workflow",
    status: "Not connected",
    tone: "blocked",
    detail: "No general engine workflow, sidecar, workspace access, or research run action is exposed.",
    action: "Not connected",
    disabled: true
  },
  {
    label: "G3",
    title: "Readiness",
    status: "Local preview",
    tone: "neutral",
    detail: "Engine details stay in diagnostics so the normal workflow remains calm.",
    action: "Open readiness",
    target: "readiness"
  }
];

export const logicNodes: LogicNode[] = [
  { label: "Idea", status: "Empty" },
  { label: "Controls", status: "Required" },
  { label: "Test plan", status: "Not connected" },
  { label: "Artifacts", status: "Waiting" }
];

export const decisionStates = ["Continue testing", "Repair", "Archive", "Quarantine"];

export const nextReadinessSteps = [
  "Connect workspace setup with explicit local access rules.",
  "Map dataset intake and capability metadata after workspace setup.",
  "Expose only reviewed engine actions when bridge policy permits it.",
  "Keep package, installer, signing, and update work separate."
];