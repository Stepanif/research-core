export type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";
export type ThemeId = "slate" | "amber" | "graphite";
export type PageId = "home" | "data" | "logic" | "replay" | "evidence" | "engine" | "readiness";
export type StatusTone = "ready" | "available" | "pending" | "blocked" | "neutral";

export type BridgeSmokeResponse = {
  request_id: string;
  bridge_version: string;
  command_id: "engine.cli_help_smoke";
  status: BridgeStatus;
  duration_ms: number;
  exit_code: number | null;
  stdout_excerpt: string;
  stderr_excerpt: string;
  engine: { name: string; version: string | null; mode: string };
  artifacts: string[];
  warnings: string[];
  errors: Array<{ code: string; message: string; stderr_excerpt: string | null; repair_hint: string | null }>;
};

export type PageDefinition = {
  id: PageId;
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  tone: StatusTone;
  primaryLabel: string;
  primaryDisabled?: boolean;
  next: string;
};

export type ProfileRow = {
  label: string;
  value: string;
  tone: StatusTone;
};

export type FlowStep = {
  label: string;
  status: string;
  tone: StatusTone;
  detail: string;
};

export type Requirement = {
  label: string;
  status: string;
  tone: StatusTone;
  detail: string;
};

export type PageContext = {
  title: string;
  body: string;
  next: string;
  boundaries: string[];
};

export const themeOptions: Array<{ id: ThemeId; label: string; detail: string }> = [
  { id: "slate", label: "Low-glare slate", detail: "Quiet neutral base with teal and brass accents." },
  { id: "amber", label: "Amber desk", detail: "Warmer contrast for long review sessions." },
  { id: "graphite", label: "Graphite", detail: "Higher contrast with cool highlights." }
];

export const navPages: PageDefinition[] = [
  {
    id: "home",
    label: "Home",
    eyebrow: "Local workbench",
    title: "Begin with one readiness action",
    summary: "NullForge stays focused until a real workspace is selected. Start by reviewing what is available now and what remains closed.",
    status: "No workspace selected",
    tone: "neutral",
    primaryLabel: "Review readiness",
    next: "Confirm the current local state before any research work begins."
  },
  {
    id: "data",
    label: "Data",
    eyebrow: "Dataset Studio",
    title: "Prepare a dataset workspace",
    summary: "Dataset intake waits for workspace access. No file picker, import task, provider feed, or dataset inventory is implied here.",
    status: "Needs setup",
    tone: "blocked",
    primaryLabel: "Workspace required",
    primaryDisabled: true,
    next: "Connect workspace setup before dataset intake."
  },
  {
    id: "logic",
    label: "Logic",
    eyebrow: "Logic Factory",
    title: "Structure a research idea",
    summary: "The logic path is visible, but creation, compile, test-plan, and runtime actions remain unavailable in this shell.",
    status: "Not connected",
    tone: "blocked",
    primaryLabel: "Logic setup unavailable",
    primaryDisabled: true,
    next: "Keep the structure visible while workflow actions stay closed."
  },
  {
    id: "replay",
    label: "Replay",
    eyebrow: "Visual Replay",
    title: "Inspect run artifacts",
    summary: "Replay can explain a recorded case after ResearchCore artifacts exist. No session is available in the current local state.",
    status: "Waiting for artifacts",
    tone: "pending",
    primaryLabel: "Artifacts required",
    primaryDisabled: true,
    next: "Add replay only after a real run creates replayable output."
  },
  {
    id: "evidence",
    label: "Evidence",
    eyebrow: "Evidence Cards",
    title: "Review evidence readiness",
    summary: "Evidence appears only after ResearchCore artifacts exist. The page keeps requirements clear without inventing results.",
    status: "Evidence pending",
    tone: "pending",
    primaryLabel: "Artifacts required",
    primaryDisabled: true,
    next: "Wait for aggregate results, controls, and limitations before decisions."
  },
  {
    id: "engine",
    label: "Engine",
    eyebrow: "ResearchCore Engine",
    title: "Check local engine availability",
    summary: "Run the existing constrained local check without opening broader engine, workspace, or sidecar actions.",
    status: "Engine check available",
    tone: "available",
    primaryLabel: "Check ResearchCore Engine",
    next: "Use the availability check to confirm that the local bridge can answer."
  },
  {
    id: "readiness",
    label: "Readiness",
    eyebrow: "Readiness",
    title: "Know what remains closed",
    summary: "Separate the current local preview from capabilities that need later implementation and review.",
    status: "No package yet",
    tone: "pending",
    primaryLabel: "Current state shown",
    primaryDisabled: true,
    next: "Use this page as the state map for unavailable capabilities."
  }
];

export const profileRows: ProfileRow[] = [
  { label: "Workspace", value: "Not selected", tone: "blocked" },
  { label: "Data", value: "Not connected", tone: "blocked" },
  { label: "Logic", value: "Not connected", tone: "blocked" },
  { label: "Engine", value: "Check available", tone: "available" },
  { label: "Package", value: "Not packaged", tone: "pending" }
];

export const setupFlow: FlowStep[] = [
  { label: "Workspace", status: "Needs setup", tone: "blocked", detail: "No local workspace is selected." },
  { label: "Data", status: "Waiting for data", tone: "pending", detail: "Dataset intake remains closed." },
  { label: "Logic", status: "Not connected", tone: "blocked", detail: "Logic creation is not connected." },
  { label: "Artifacts", status: "Waiting for artifacts", tone: "pending", detail: "No run output is available." },
  { label: "Evidence", status: "Evidence pending", tone: "pending", detail: "No aggregate evidence is recorded." }
];

export const readinessRequirements: Requirement[] = [
  { label: "Workspace", status: "Needs setup", tone: "blocked", detail: "Workspace selection and file access are not connected." },
  { label: "Dataset intake", status: "Waiting for data", tone: "pending", detail: "No dataset has been selected or imported." },
  { label: "Logic builder", status: "Not connected", tone: "blocked", detail: "Logic cards and compiler flow are not exposed in this shell." },
  { label: "Engine bridge", status: "Engine check available", tone: "available", detail: "Only the constrained availability check is exposed." },
  { label: "Replay", status: "Waiting for artifacts", tone: "pending", detail: "Replay needs recorded run artifacts." },
  { label: "Evidence", status: "Evidence pending", tone: "pending", detail: "Evidence cards need aggregate results and controls." },
  { label: "Desktop package", status: "No package yet", tone: "pending", detail: "No packaged executable, installer, signing, or update flow exists." }
];

export const artifactRequirements: Requirement[] = [
  { label: "Dataset metadata", status: "Waiting for data", tone: "pending", detail: "No dataset is selected." },
  { label: "Logic card", status: "Not connected", tone: "blocked", detail: "No logic card is created." },
  { label: "Run output", status: "Waiting for artifacts", tone: "pending", detail: "No research run is recorded." },
  { label: "Controls", status: "Evidence pending", tone: "pending", detail: "No null or ablation output is recorded." },
  { label: "Review decision", status: "Evidence pending", tone: "pending", detail: "No decision is ready." }
];

export const pageContexts: Record<PageId, PageContext> = {
  home: {
    title: "Current state",
    body: "The shell is ready for local visual review while workspace-dependent capabilities stay closed.",
    next: "Review readiness, then check the engine if needed.",
    boundaries: ["No workspace is selected.", "Dataset intake waits for workspace access.", "Evidence appears after ResearchCore artifacts exist."]
  },
  data: {
    title: "Dataset path",
    body: "Data work begins with a workspace. This page does not imply imported files or provider connections.",
    next: "Connect workspace access before data intake.",
    boundaries: ["No dataset list is shown.", "No import task is running.", "No source provider is connected."]
  },
  logic: {
    title: "Logic path",
    body: "The builder shape is visible, but generation, compile, and execution remain unavailable.",
    next: "Create real workspace and data context before logic creation.",
    boundaries: ["No generated logic is shown.", "No compiler action is exposed.", "No model behavior is active."]
  },
  replay: {
    title: "Replay path",
    body: "Replay waits for recorded run artifacts and remains a case-inspection surface.",
    next: "Add replay only after run output exists.",
    boundaries: ["No session is selected.", "No artifact file is opened.", "Evidence remains a separate requirement."]
  },
  evidence: {
    title: "Evidence path",
    body: "Evidence is a later review surface backed by real artifacts, controls, and limitations.",
    next: "Wait for aggregate results before any decision surface is active.",
    boundaries: ["No evidence card exists.", "No result is shown.", "No decision claim is made."]
  },
  engine: {
    title: "Engine check",
    body: "Only the existing availability check is exposed through the current bridge surface.",
    next: "Run the check or review diagnostics after a response.",
    boundaries: ["No general engine workflow is open.", "No sidecar action is added.", "No workspace command is added."]
  },
  readiness: {
    title: "State map",
    body: "Readiness keeps current availability and closed capabilities in one quiet review surface.",
    next: "Use the map before moving to workspace implementation.",
    boundaries: ["No packaged executable exists.", "No installer, signing, or updater exists.", "No private alpha is active."]
  }
};

export function getStoredTheme(): ThemeId {
  if (typeof window === "undefined") return "slate";
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

export function statusClass(status: string) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function bridgeTone(status: BridgeStatus): StatusTone {
  if (status === "OK") return "available";
  if (status === "BLOCKED" || status === "ERROR") return "blocked";
  return "pending";
}