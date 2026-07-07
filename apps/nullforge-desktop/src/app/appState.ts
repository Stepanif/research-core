export type PageId = "home" | "data" | "logic" | "replay" | "evidence" | "engine" | "readiness";
export type ThemeId = "slate" | "amber" | "graphite";
export type Tone = "good" | "available" | "waiting" | "closed" | "neutral";
export type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";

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

export type NavItem = {
  id: PageId;
  label: string;
  status: string;
  tone: Tone;
};

export type PageIntro = {
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  tone: Tone;
  primary: string;
  primaryState?: "enabled" | "disabled";
  secondary?: string;
};

export type ContextNote = {
  title: string;
  body: string;
  next: string;
  details: string[];
};

export type Requirement = {
  label: string;
  state: string;
  tone: Tone;
  detail: string;
};

export const themeOptions: Array<{ id: ThemeId; label: string; detail: string }> = [
  { id: "slate", label: "Low-glare slate", detail: "Neutral dark surface with cool brand contrast." },
  { id: "amber", label: "Amber desk", detail: "Warmer review mode for late sessions." },
  { id: "graphite", label: "Graphite", detail: "Crystalline contrast with a quieter base." }
];

export const navigation: NavItem[] = [
  { id: "home", label: "Home", status: "No workspace selected", tone: "neutral" },
  { id: "data", label: "Data", status: "Needs workspace", tone: "closed" },
  { id: "logic", label: "Logic", status: "Not connected", tone: "closed" },
  { id: "replay", label: "Replay", status: "Needs artifacts", tone: "waiting" },
  { id: "evidence", label: "Evidence", status: "Awaiting artifacts", tone: "waiting" },
  { id: "engine", label: "Engine", status: "Check available", tone: "available" },
  { id: "readiness", label: "Readiness", status: "No package yet", tone: "waiting" }
];

export const pageIntros: Record<PageId, PageIntro> = {
  home: {
    eyebrow: "Local workbench",
    title: "Good morning. Begin local readiness.",
    summary: "NullForge is ready for local review. Real research work stays gated until a workspace, data intake, and artifacts exist.",
    status: "No workspace selected",
    tone: "neutral",
    primary: "Review readiness",
    secondary: "Check engine"
  },
  data: {
    eyebrow: "Dataset Studio",
    title: "Dataset work starts with workspace access.",
    summary: "No workspace is selected, so dataset intake remains unavailable and no inventory is shown.",
    status: "Workspace required",
    tone: "closed",
    primary: "Workspace required",
    primaryState: "disabled"
  },
  logic: {
    eyebrow: "Logic Factory",
    title: "Structure the idea before runtime exists.",
    summary: "Logic creation remains unavailable until workspace and data context are connected.",
    status: "Not connected",
    tone: "closed",
    primary: "Logic setup unavailable",
    primaryState: "disabled"
  },
  replay: {
    eyebrow: "Visual Replay",
    title: "Replay waits for recorded artifacts.",
    summary: "Replay is for case inspection after a real ResearchCore run creates replayable output.",
    status: "Needs artifacts",
    tone: "waiting",
    primary: "Artifacts required",
    primaryState: "disabled"
  },
  evidence: {
    eyebrow: "Evidence Cards",
    title: "Evidence appears after real outputs exist.",
    summary: "This page keeps evidence requirements visible without inventing results or decisions.",
    status: "Awaiting artifacts",
    tone: "waiting",
    primary: "Artifacts required",
    primaryState: "disabled"
  },
  engine: {
    eyebrow: "ResearchCore Engine",
    title: "Check local engine availability.",
    summary: "Run the existing constrained bridge check. Broader engine, workspace, and sidecar actions stay closed.",
    status: "Check available",
    tone: "available",
    primary: "Check ResearchCore Engine"
  },
  readiness: {
    eyebrow: "Readiness",
    title: "Current state, without overclaiming.",
    summary: "Readiness separates what can be reviewed locally from capabilities that still need scoped implementation.",
    status: "No package yet",
    tone: "waiting",
    primary: "Current state shown",
    primaryState: "disabled"
  }
};

export const contextNotes: Record<PageId, ContextNote> = {
  home: {
    title: "Start point",
    body: "The shell is composed around one immediate action: understand readiness before attempting research work.",
    next: "Review readiness or run the engine check.",
    details: ["No workspace is selected.", "Dataset intake is unavailable.", "Evidence waits for ResearchCore artifacts."]
  },
  data: {
    title: "Data boundary",
    body: "Data remains honest: no file browser, provider feed, or dataset list appears until workspace behavior exists.",
    next: "Connect workspace setup in a later scoped task.",
    details: ["No files are opened.", "No dataset is imported.", "Capability mapping waits for metadata."]
  },
  logic: {
    title: "Logic boundary",
    body: "The page frames the path from idea to test structure while keeping generation and runtime unavailable.",
    next: "Wait for workspace and data context before logic creation.",
    details: ["No generated logic is shown.", "No compiler action is exposed.", "No model behavior is active."]
  },
  replay: {
    title: "Replay boundary",
    body: "Replay is a case-inspection surface and does not replace aggregate evidence.",
    next: "Create run artifacts before replay inspection.",
    details: ["No replay session is selected.", "No artifact file is opened.", "Evidence remains separate."]
  },
  evidence: {
    title: "Evidence boundary",
    body: "Evidence remains a later review surface backed by artifacts, controls, and limitations.",
    next: "Wait for aggregate outputs and controls.",
    details: ["No evidence card exists.", "No result is shown.", "No decision claim is made."]
  },
  engine: {
    title: "Engine boundary",
    body: "Only the existing availability check is exposed through the current bridge surface.",
    next: "Run the check, then inspect diagnostics if needed.",
    details: ["No general engine workflow is open.", "No sidecar action is added.", "No workspace command is added."]
  },
  readiness: {
    title: "Readiness boundary",
    body: "This page is the calm state map for what remains closed in the local app.",
    next: "Use the map before moving to workspace implementation.",
    details: ["No packaged executable exists.", "No installer or updater exists.", "No private alpha is active."]
  }
};

export const profileRows: Requirement[] = [
  { label: "Workspace", state: "Not selected", tone: "closed", detail: "Local workspace behavior is not connected." },
  { label: "Data", state: "Not connected", tone: "closed", detail: "No dataset intake path is available." },
  { label: "Logic", state: "Not connected", tone: "closed", detail: "No logic card can be created yet." },
  { label: "Engine", state: "Check available", tone: "available", detail: "Only availability check is exposed." }
];

export const setupRequirements: Requirement[] = [
  { label: "Workspace", state: "Needs setup", tone: "closed", detail: "Workspace selection and file access are unavailable." },
  { label: "Dataset intake", state: "Waiting", tone: "waiting", detail: "No dataset has been selected or imported." },
  { label: "Logic builder", state: "Not connected", tone: "closed", detail: "Creation and compile actions are unavailable." },
  { label: "Run artifacts", state: "Waiting", tone: "waiting", detail: "No ResearchCore output is available." },
  { label: "Evidence", state: "Awaiting artifacts", tone: "waiting", detail: "Evidence needs aggregate results and controls." },
  { label: "Desktop package", state: "No package yet", tone: "waiting", detail: "No packaged executable or installer exists." }
];

export function getStoredTheme(): ThemeId {
  if (typeof window === "undefined") return "slate";
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

export function bridgeTone(status: BridgeStatus): Tone {
  if (status === "OK") return "available";
  if (status === "BLOCKED" || status === "ERROR") return "closed";
  return "waiting";
}