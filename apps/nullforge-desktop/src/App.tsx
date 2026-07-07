import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";
type ThemeId = "slate" | "amber" | "graphite";
type PageId = "home" | "data" | "logic" | "replay" | "evidence" | "engine" | "readiness";
type StatusTone = "ready" | "available" | "pending" | "blocked" | "neutral";

type BridgeSmokeResponse = {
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

type Page = {
  id: PageId;
  label: string;
  short: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  tone: StatusTone;
  primaryAction: string;
  primaryDisabled?: boolean;
  next: string;
};

type SurfaceCard = {
  label: string;
  title: string;
  status: string;
  tone: StatusTone;
  detail: string;
  action: string;
  disabled?: boolean;
  target?: PageId;
};

type ProfileRow = {
  label: string;
  value: string;
  tone: StatusTone;
};

type FlowStep = {
  label: string;
  status: string;
  tone: StatusTone;
  detail: string;
};

type Requirement = {
  label: string;
  status: string;
  tone: StatusTone;
  detail: string;
};

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "slate", label: "Low-glare slate" },
  { id: "amber", label: "Amber desk" },
  { id: "graphite", label: "Graphite" }
];

const pages: Page[] = [
  {
    id: "home",
    label: "Home",
    short: "Home",
    eyebrow: "Local workbench",
    title: "Start with one local readiness action",
    summary: "NullForge is quiet until a real workspace exists. Review what is available now and what remains gated before research work begins.",
    status: "No workspace selected",
    tone: "neutral",
    primaryAction: "Review readiness",
    next: "Confirm the current local preview state."
  },
  {
    id: "data",
    label: "Data",
    short: "Data",
    eyebrow: "Dataset Studio",
    title: "Prepare a dataset workspace",
    summary: "A serious intake surface for local datasets once workspace access and data capability mapping are connected.",
    status: "Needs setup",
    tone: "blocked",
    primaryAction: "Choose workspace",
    primaryDisabled: true,
    next: "No workspace is configured yet."
  },
  {
    id: "logic",
    label: "Logic",
    short: "Logic",
    eyebrow: "Logic Factory",
    title: "Structure a research idea",
    summary: "Organize hypotheses, controls, and test-plan requirements before runtime compiler behavior is exposed.",
    status: "Not connected",
    tone: "blocked",
    primaryAction: "Create logic",
    primaryDisabled: true,
    next: "Logic creation is waiting for a connected workflow."
  },
  {
    id: "replay",
    label: "Replay",
    short: "Replay",
    eyebrow: "Visual Replay",
    title: "Inspect run artifacts",
    summary: "Replay will explain individual cases after ResearchCore artifacts exist; it does not stand in for aggregate evidence.",
    status: "Waiting for artifacts",
    tone: "pending",
    primaryAction: "Open replay",
    primaryDisabled: true,
    next: "No replay artifact is available yet."
  },
  {
    id: "evidence",
    label: "Evidence",
    short: "Evidence",
    eyebrow: "Evidence Cards",
    title: "Review evidence readiness",
    summary: "Keep aggregate results, controls, limitations, and decisions separated from unreviewed workspace state.",
    status: "Evidence pending",
    tone: "pending",
    primaryAction: "Review evidence",
    primaryDisabled: true,
    next: "Evidence is awaiting ResearchCore artifacts."
  },
  {
    id: "engine",
    label: "Engine",
    short: "Engine",
    eyebrow: "ResearchCore Engine",
    title: "Check local engine availability",
    summary: "Run the existing constrained local check without opening broader engine, workspace, or sidecar actions.",
    status: "Engine check available",
    tone: "available",
    primaryAction: "Check ResearchCore Engine",
    next: "Use the check to confirm that the local bridge can answer."
  },
  {
    id: "readiness",
    label: "Readiness",
    short: "Ready",
    eyebrow: "Readiness",
    title: "Know what remains gated",
    summary: "Separate the current local preview from capabilities that require later implementation and review.",
    status: "No package yet",
    tone: "pending",
    primaryAction: "Current state",
    primaryDisabled: true,
    next: "This is a local preview build with no packaged executable."
  }
];

const profileRows: ProfileRow[] = [
  { label: "Workspace", value: "Not selected", tone: "blocked" },
  { label: "Data", value: "Not connected", tone: "blocked" },
  { label: "Logic", value: "Not connected", tone: "blocked" },
  { label: "Engine", value: "Check available", tone: "available" },
  { label: "Mode", value: "Local preview", tone: "neutral" }
];

const setupFlow: FlowStep[] = [
  { label: "Workspace", status: "Needs setup", tone: "blocked", detail: "No local workspace is selected." },
  { label: "Data", status: "Waiting for data", tone: "pending", detail: "Dataset intake is not connected." },
  { label: "Logic", status: "Not connected", tone: "blocked", detail: "Logic creation is not connected." },
  { label: "Artifacts", status: "Waiting for artifacts", tone: "pending", detail: "No run output is available." },
  { label: "Evidence", status: "Evidence pending", tone: "pending", detail: "No aggregate evidence is recorded." }
];

const readinessRequirements: Requirement[] = [
  { label: "Workspace", status: "Needs setup", tone: "blocked", detail: "Workspace selection and file access are not connected." },
  { label: "Dataset intake", status: "Waiting for data", tone: "pending", detail: "No dataset has been selected or imported." },
  { label: "Logic builder", status: "Not connected", tone: "blocked", detail: "Logic cards and compiler flow are not exposed in this shell." },
  { label: "Engine bridge", status: "Engine check available", tone: "available", detail: "Only the constrained availability check is exposed." },
  { label: "Replay", status: "Waiting for artifacts", tone: "pending", detail: "Replay needs recorded run artifacts." },
  { label: "Evidence", status: "Evidence pending", tone: "pending", detail: "Evidence cards need aggregate results and controls." },
  { label: "Desktop package", status: "No package yet", tone: "pending", detail: "No packaged executable, installer, signing, or update flow exists." }
];

const homeCards: SurfaceCard[] = [
  {
    label: "01",
    title: "Workspace state",
    status: "Needs setup",
    tone: "blocked",
    detail: "No local workspace is selected. Data, logic, replay, and evidence surfaces stay gated until that capability exists.",
    action: "Choose workspace",
    disabled: true
  },
  {
    label: "02",
    title: "ResearchCore Engine",
    status: "Engine check available",
    tone: "available",
    detail: "The current safe bridge surface can run the constrained availability check from the Engine page.",
    action: "Check engine",
    target: "engine"
  },
  {
    label: "03",
    title: "Readiness map",
    status: "Local only",
    tone: "neutral",
    detail: "The app shell is ready for local visual review while connected research workflows remain gated.",
    action: "Open readiness",
    target: "readiness"
  }
];

const dataCards: SurfaceCard[] = [
  {
    label: "D1",
    title: "Dataset library",
    status: "No dataset selected",
    tone: "pending",
    detail: "A dataset list will appear only after a workspace and data intake path are connected.",
    action: "Choose workspace",
    disabled: true
  },
  {
    label: "D2",
    title: "Import path",
    status: "Not connected",
    tone: "blocked",
    detail: "File selection, scanning, import, and mutation are outside the current shell.",
    action: "Requires workspace setup",
    disabled: true
  },
  {
    label: "D3",
    title: "Capability map",
    status: "Waiting for data",
    tone: "pending",
    detail: "Capabilities will be derived from accepted dataset metadata after intake exists.",
    action: "Review readiness",
    target: "readiness"
  }
];

const logicCards: SurfaceCard[] = [
  {
    label: "L1",
    title: "Logic library",
    status: "Empty",
    tone: "neutral",
    detail: "No research idea has been created in this shell.",
    action: "Create logic",
    disabled: true
  },
  {
    label: "L2",
    title: "Compiler path",
    status: "Not connected",
    tone: "blocked",
    detail: "Compile, test-plan generation, and runtime execution are not exposed here.",
    action: "Requires next build step",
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

const replayCards: SurfaceCard[] = [
  {
    label: "R1",
    title: "Replay sessions",
    status: "Waiting for artifacts",
    tone: "pending",
    detail: "No run artifacts are available for replay inspection.",
    action: "Open replay",
    disabled: true
  },
  {
    label: "R2",
    title: "Timeline viewer",
    status: "Not connected",
    tone: "blocked",
    detail: "Timeline loading and artifact selection remain closed until runs exist.",
    action: "Requires run artifacts",
    disabled: true
  },
  {
    label: "R3",
    title: "Case limits",
    status: "Local only",
    tone: "neutral",
    detail: "A replay can explain one case. Evidence review still needs aggregate support.",
    action: "Open evidence",
    target: "evidence"
  }
];

const evidenceCards: SurfaceCard[] = [
  {
    label: "E1",
    title: "Evidence cards",
    status: "Evidence pending",
    tone: "pending",
    detail: "No evidence card exists because no real run output is connected.",
    action: "Await artifacts",
    disabled: true
  },
  {
    label: "E2",
    title: "Requirements",
    status: "Waiting for artifacts",
    tone: "pending",
    detail: "Aggregate results, nulls, ablations, limitations, and audit status must be present before decisions.",
    action: "Review readiness",
    target: "readiness"
  },
  {
    label: "E3",
    title: "Decision states",
    status: "Local only",
    tone: "neutral",
    detail: "Continue testing, repair, archive, and quarantine remain review states, not claims.",
    action: "Keep visible"
  }
];

const readinessCards: SurfaceCard[] = [
  {
    label: "P1",
    title: "Local preview build",
    status: "Ready",
    tone: "ready",
    detail: "Navigation, theme behavior, page surfaces, and the engine check can be reviewed locally.",
    action: "Review current state"
  },
  {
    label: "P2",
    title: "Desktop package",
    status: "No package yet",
    tone: "pending",
    detail: "No packaged executable, installer, signing, or updater exists.",
    action: "Requires package work",
    disabled: true
  },
  {
    label: "P3",
    title: "Connected workspace",
    status: "Needs setup",
    tone: "blocked",
    detail: "Workspace selection, file access, and dataset import are not connected.",
    action: "Requires workspace build",
    disabled: true
  }
];

const artifactRequirements: Requirement[] = [
  { label: "Dataset metadata", status: "Waiting for data", tone: "pending", detail: "No dataset selected." },
  { label: "Logic card", status: "Not connected", tone: "blocked", detail: "No logic card created." },
  { label: "Run output", status: "Waiting for artifacts", tone: "pending", detail: "No research run recorded." },
  { label: "Controls", status: "Evidence pending", tone: "pending", detail: "No null or ablation output recorded." },
  { label: "Review decision", status: "Evidence pending", tone: "pending", detail: "No decision is ready." }
];

function getStoredTheme(): ThemeId {
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

function statusClass(status: string) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function bridgeTone(status: BridgeStatus): StatusTone {
  return status === "OK" ? "available" : status === "BLOCKED" || status === "ERROR" ? "blocked" : "pending";
}

function StatusBadge({ status, tone }: { status: string; tone?: StatusTone }) {
  return <span className={"status-badge status-badge--" + (tone ?? statusClass(status))}>{status}</span>;
}

function ActionButton({ children, disabled, onClick, variant = "primary" }: { children: ReactNode; disabled?: boolean; onClick?: () => void; variant?: "primary" | "secondary" | "quiet" }) {
  return (
    <button type="button" className={"action-button action-button--" + variant} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

function NullForgeLogo() {
  return (
    <div className="nullforge-logo" aria-label="NullForge">
      <svg className="nullforge-logo__mark" viewBox="0 0 48 48" role="img" aria-label="NullForge mark">
        <defs>
          <linearGradient id="nf-mark-gradient" x1="8" y1="40" x2="40" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--accent-cyan)" />
            <stop offset="0.55" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent-strong)" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="40" height="40" rx="10" fill="var(--mark-bg)" />
        <path d="M15 34V14l18 20V14" fill="none" stroke="url(#nf-mark-gradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
        <path d="M35 11l5-4M38 17h6M35 23l5 4" fill="none" stroke="var(--accent-strong)" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
      <div className="nullforge-logo__wordmark">
        <strong>NullForge</strong>
        <span>Local research workbench</span>
      </div>
    </div>
  );
}
function SectionPanel({ eyebrow, title, summary, children, className = "" }: { eyebrow: string; title: string; summary?: string; children: ReactNode; className?: string }) {
  const panelClass = ("section-panel " + className).trim();
  return (
    <section className={panelClass}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        {summary ? <p>{summary}</p> : null}
      </div>
      {children}
    </section>
  );
}

function DisclosurePanel({ eyebrow, title, summary, children, className = "", defaultOpen = false }: { eyebrow?: string; title: string; summary: string; children: ReactNode; className?: string; defaultOpen?: boolean }) {
  const panelClass = ("disclosure-panel " + className).trim();
  return (
    <details className={panelClass} open={defaultOpen}>
      <summary>
        <span className="disclosure-summary-copy">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        <span className="disclosure-icon" aria-hidden="true" />
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}

function FocusPanel({ eyebrow, title, detail, status, tone, children }: { eyebrow: string; title: string; detail: string; status: string; tone: StatusTone; children?: ReactNode }) {
  return (
    <section className="focus-panel" aria-label={title}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{detail}</p>
      </div>
      <aside className="focus-panel__state">
        <StatusBadge status={status} tone={tone} />
        {children ? <span>{children}</span> : null}
      </aside>
    </section>
  );
}
function ResearchProfile() {
  return (
    <section className="research-profile" aria-label="Research Profile">
      <div className="profile-heading">
        <div>
          <span className="eyebrow">Research Profile</span>
          <h2>Local / Market Research</h2>
        </div>
        <StatusBadge status="No workspace selected" tone="blocked" />
      </div>
      <details className="profile-details">
        <summary>Current state</summary>
        <div className="profile-rows">
          {profileRows.map((row) => (
            <div className="profile-row" key={row.label}>
              <span>{row.label}</span>
              <strong className={"tone-" + row.tone}>{row.value}</strong>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

function SideRail({ activePage, onNavigate, theme, selectedThemeLabel, onThemeChange }: { activePage: PageId; onNavigate: (page: PageId) => void; theme: ThemeId; selectedThemeLabel: string; onThemeChange: (theme: ThemeId) => void }) {
  return (
    <aside className="side-rail" aria-label="NullForge navigation">
      <div className="brand-lockup">
        <NullForgeLogo />
      </div>
      <nav className="rail-nav" aria-label="Workbench pages">
        {pages.map((page) => (
          <button
            type="button"
            key={page.id}
            className={page.id === activePage ? "rail-nav__item rail-nav__item--active" : "rail-nav__item"}
            aria-current={page.id === activePage ? "page" : undefined}
            onClick={() => onNavigate(page.id)}
          >
            <span>{page.label}</span>
            {page.id === activePage ? <small>{page.status}</small> : null}
          </button>
        ))}
      </nav>
      <ResearchProfile />
      <section className="theme-panel" aria-labelledby="theme-panel-title">
        <span className="eyebrow">Theme</span>
        <h2 id="theme-panel-title">{selectedThemeLabel}</h2>
        <label htmlFor="theme-select">Workbench colors</label>
        <select id="theme-select" value={theme} onChange={(event) => onThemeChange(event.target.value as ThemeId)}>
          {themeOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </section>
    </aside>
  );
}

function TopBar({ active, onNavigate }: { active: Page; onNavigate: (page: PageId) => void }) {
  return (
    <div className="top-bar">
      <div className="top-context" aria-label="Workspace state">
        <span>Workspace</span>
        <strong>No workspace selected</strong>
      </div>
      <div className="top-status" aria-label="Current local state">
        <StatusBadge status="Local only" tone="neutral" />
        <StatusBadge status="No package yet" tone="pending" />
        <button type="button" className="mini-link" onClick={() => onNavigate("engine")}>
          Engine check
        </button>
      </div>
      <div className="page-chip" aria-label="Active page">
        <span>{active.label}</span>
      </div>
    </div>
  );
}

function PageHeader({ page, onPrimary }: { page: Page; onPrimary: () => void }) {
  return (
    <header className="page-header">
      <div className="page-header__copy">
        <span className="eyebrow">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
      <aside className="page-action" aria-label="Current page action">
        <StatusBadge status={page.status} tone={page.tone} />
        <strong>{page.next}</strong>
        <ActionButton disabled={page.primaryDisabled} onClick={onPrimary}>
          {page.primaryAction}
        </ActionButton>
      </aside>
    </header>
  );
}

function SurfaceCardView({ card, onNavigate, onEngineCheck }: { card: SurfaceCard; onNavigate: (page: PageId) => void; onEngineCheck?: () => void }) {
  function handleAction() {
    if (card.disabled) return;
    if (card.target) onNavigate(card.target);
    if (card.title === "ResearchCore Engine") onEngineCheck?.();
  }

  return (
    <article className={"surface-card surface-card--" + card.tone}>
      <div className="card-topline">
        <span className="card-label">{card.label}</span>
        <StatusBadge status={card.status} tone={card.tone} />
      </div>
      <h3>{card.title}</h3>
      <p>{card.detail}</p>
      <ActionButton variant={card.disabled ? "quiet" : "secondary"} disabled={card.disabled} onClick={handleAction}>
        {card.action}
      </ActionButton>
    </article>
  );
}

function SurfaceGrid({ cards, onNavigate, onEngineCheck }: { cards: SurfaceCard[]; onNavigate: (page: PageId) => void; onEngineCheck?: () => void }) {
  return (
    <section className="surface-grid" aria-label="Page actions">
      {cards.map((card) => (
        <SurfaceCardView card={card} key={card.label + "-" + card.title} onNavigate={onNavigate} onEngineCheck={onEngineCheck} />
      ))}
    </section>
  );
}

function FlowMap({ items = setupFlow }: { items?: FlowStep[] }) {
  return (
    <div className="flow-map" aria-label="Workspace setup flow">
      {items.map((item, index) => (
        <div className={"flow-step flow-step--" + item.tone} key={item.label}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>{item.label}</strong>
            <StatusBadge status={item.status} tone={item.tone} />
            <p>{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RequirementList({ items }: { items: Requirement[] }) {
  return (
    <div className="requirement-list" role="list">
      {items.map((item) => (
        <div className="requirement-row" role="listitem" key={item.label}>
          <div>
            <strong>{item.label}</strong>
            <p>{item.detail}</p>
          </div>
          <StatusBadge status={item.status} tone={item.tone} />
        </div>
      ))}
    </div>
  );
}

function EmptySurface({ title, detail, action, status, tone = "pending" }: { title: string; detail: string; action: string; status: string; tone?: StatusTone }) {
  return (
    <section className="empty-surface" aria-label={title}>
      <div className="empty-surface__mark" aria-hidden="true">
        <span />
      </div>
      <div>
        <StatusBadge status={status} tone={tone} />
        <h2>{title}</h2>
        <p>{detail}</p>
      </div>
      <ActionButton variant="quiet" disabled>
        {action}
      </ActionButton>
    </section>
  );
}

function HomePage({ onNavigate, onEngineCheck }: { onNavigate: (page: PageId) => void; onEngineCheck: () => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <FocusPanel
        eyebrow="Workspace summary"
        title="No workspace selected"
        detail="The primary surface stays focused on readiness. Data, logic, replay, and evidence remain visible as paths, but detailed requirements are collapsed until needed."
        status="Needs setup"
        tone="blocked"
      >
        Engine check available from the Engine page.
      </FocusPanel>
      <DisclosurePanel eyebrow="Setup sequence" title="Work surfaces unlock in order" summary="Workspace first; artifacts and evidence only after real ResearchCore outputs exist.">
        <FlowMap />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Workbench areas" title="Secondary surfaces" summary="Data, logic, replay, evidence, engine, and readiness remain reachable without crowding the home surface.">
        <section className="page-launchpad" aria-label="Workbench pages">
          {pages.filter((page) => page.id !== "home").map((page) => (
            <button type="button" key={page.id} className="launch-tile" onClick={() => onNavigate(page.id)}>
              <span>{page.eyebrow}</span>
              <strong>{page.label}</strong>
              <StatusBadge status={page.status} tone={page.tone} />
            </button>
          ))}
        </section>
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Action detail" title="Current reachable actions" summary="Workspace setup, engine check, and readiness remain reviewable from the correct layer.">
        <SurfaceGrid cards={homeCards} onNavigate={onNavigate} onEngineCheck={onEngineCheck} />
      </DisclosurePanel>
    </div>
  );
}

function DataPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <FocusPanel eyebrow="Dataset library" title="Workspace not configured" detail="Dataset intake waits for workspace access. No file picker, import task, or dataset inventory is implied by this preview." status="Needs setup" tone="blocked" />
      <DisclosurePanel eyebrow="Dataset details" title="Workspace setup path" summary="The page keeps the data path visible while disabled actions stay below the primary surface.">
        <SurfaceGrid cards={dataCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Capability map" title="Waiting for accepted metadata" summary="Capability mapping should be derived from actual dataset metadata, not copied from previews.">
        <RequirementList items={artifactRequirements.slice(0, 2)} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Ingestion tasks" title="No active tasks" summary="No import, scan, or mutation task is running in this local preview.">
        <div className="quiet-note">Data intake will stay disabled until workspace behavior is explicitly connected.</div>
      </DisclosurePanel>
    </div>
  );
}

function LogicPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <FocusPanel eyebrow="Logic setup" title="No research idea selected" detail="The logic path is present, but creation, compilation, test-plan generation, and runtime execution are not connected in this shell." status="Not connected" tone="blocked" />
      <DisclosurePanel eyebrow="Logic canvas" title="Builder structure" summary="The builder shape is preserved as secondary detail, not as an active workflow.">
        <div className="logic-canvas" aria-label="Logic structure preview">
          {[
            { label: "Idea", status: "Empty" },
            { label: "Controls", status: "Required" },
            { label: "Test plan", status: "Not connected" },
            { label: "Artifacts", status: "Waiting" }
          ].map((node) => (
            <div className="logic-node" key={node.label}>
              <strong>{node.label}</strong>
              <span>{node.status}</span>
            </div>
          ))}
        </div>
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Action detail" title="Logic actions and boundaries" summary="Disabled setup actions stay reachable without occupying the primary surface.">
        <SurfaceGrid cards={logicCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Builder requirements" title="What must exist before a run" summary="Structure comes before execution; execution is not connected here.">
        <RequirementList items={artifactRequirements.slice(1, 5)} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Details" title="LogicCard boundary" summary="Logic should become a reviewable card before compile and test-plan steps are exposed.">
        <div className="quiet-note">No generated logic, model output, or run result is shown in this shell.</div>
      </DisclosurePanel>
    </div>
  );
}

function ReplayPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <SectionPanel eyebrow="Replay viewer" title="Awaiting run artifacts" summary="Replay is reserved for explaining one recorded case after artifacts exist.">
        <div className="replay-viewer" aria-label="Replay viewer empty state">
          <div className="timeline-track"><span /></div>
          <div className="timeline-labels">
            <span>Known at</span>
            <span>Decision</span>
            <span>Outcome</span>
          </div>
          <p>No replay session is selected.</p>
        </div>
      </SectionPanel>
      <DisclosurePanel eyebrow="Replay actions" title="Artifact requirements" summary="Replay actions stay visible in detail until real run artifacts exist.">
        <SurfaceGrid cards={replayCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Selected replay" title="No case selected" summary="Case inspection appears only after a ResearchCore run produces replayable output.">
        <EmptySurface title="No replay available" detail="Run artifacts are required before the viewer can show time, decision, and outcome context." action="Requires run artifacts" status="Waiting for artifacts" />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Boundary" title="Replay explains one case" summary="Aggregate evidence remains the decision surface.">
        <RequirementList items={artifactRequirements.slice(2, 5)} />
      </DisclosurePanel>
    </div>
  );
}

function EvidencePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <FocusPanel eyebrow="Evidence cards" title="Evidence awaiting ResearchCore artifacts" detail="Evidence appears after real ResearchCore artifacts exist. The shell does not invent evidence cards, results, or review decisions." status="Evidence pending" tone="pending" />
      <DisclosurePanel eyebrow="Evidence actions" title="Evidence card requirements" summary="Decision support remains available as detail, not as unearned proof.">
        <SurfaceGrid cards={evidenceCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Requirements" title="Decision inputs" summary="Every evidence card should be backed by reviewable artifacts.">
        <RequirementList items={artifactRequirements} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Decision states" title="Review outcomes remain gated" summary="Available labels describe workflow posture, not performance or product quality.">
        <div className="decision-strip">
          {['Continue testing', 'Repair', 'Archive', 'Quarantine'].map((state) => (
            <span key={state}>{state}</span>
          ))}
        </div>
      </DisclosurePanel>
    </div>
  );
}

function EnginePage({ result, invokeError, isRunning, onEngineCheck, onNavigate }: { result: BridgeSmokeResponse | null; invokeError: string | null; isRunning: boolean; onEngineCheck: () => void; onNavigate: (page: PageId) => void }) {
  const currentStatus = isRunning ? "Checking" : result ? result.status : "Not checked";
  const currentTone = isRunning ? "pending" : result ? bridgeTone(result.status) : "pending";
  return (
    <div className="page-stack page-stack--calm">
      <SectionPanel eyebrow="Local check" title="ResearchCore Engine availability" summary="One allowlisted check is available. Broader research commands remain closed.">
        <div className="engine-check-card">
          <div>
            <StatusBadge status={currentStatus} tone={currentTone} />
            <h2>{isRunning ? "Checking engine availability" : result ? "Latest check result" : "Engine check has not run"}</h2>
            <p>{isRunning ? "Waiting for the local bridge response." : result ? "The local bridge returned a response for the constrained availability check." : "Use the page action to confirm whether the local engine help surface can answer."}</p>
          </div>
        </div>
        {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
        <DisclosurePanel className="diagnostics-panel" eyebrow="Diagnostics" title="Bridge command details" summary="Command and bridge identifiers are kept in tertiary detail.">
          <dl>
            <div>
              <dt>Command ID</dt>
              <dd>engine.cli_help_smoke</dd>
            </div>
            <div>
              <dt>Bridge action</dt>
              <dd>run_engine_cli_help_smoke</dd>
            </div>
            <div>
              <dt>Bridge scope</dt>
              <dd>Availability check only</dd>
            </div>
          </dl>
        </DisclosurePanel>
        {result ? (
          <DisclosurePanel className="engine-result" eyebrow="Latest result" title="Returned engine check details" summary="Output excerpts and returned metadata from the constrained availability check." defaultOpen>
            <dl className="metric-grid">
              <div><dt>Status</dt><dd><StatusBadge status={result.status} tone={bridgeTone(result.status)} /></dd></div>
              <div><dt>Duration</dt><dd>{result.duration_ms} ms</dd></div>
              <div><dt>Exit code</dt><dd>{result.exit_code ?? "n/a"}</dd></div>
              <div><dt>Bridge</dt><dd>{result.bridge_version}</dd></div>
            </dl>
            <div className="output-grid">
              <section><h3>stdout</h3><pre>{result.stdout_excerpt || "No stdout captured."}</pre></section>
              <section><h3>stderr</h3><pre>{result.stderr_excerpt || "No stderr captured."}</pre></section>
            </div>
            <section className="artifact-panel">
              <div>
                <span className="eyebrow">Artifacts</span>
                <h3>Returned metadata</h3>
              </div>
              <StatusBadge status={String(result.artifacts.length) + " returned"} tone={result.artifacts.length > 0 ? "available" : "neutral"} />
              {result.artifacts.length > 0 ? (
                <ul>{result.artifacts.map((artifact, index) => <li key={artifact + "-" + String(index)}>{artifact}</li>)}</ul>
              ) : (
                <p>No artifacts were returned by this check.</p>
              )}
            </section>
            {result.warnings.length > 0 ? <ul className="note-list">{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul> : null}
            {result.errors.length > 0 ? <ul className="error-list">{result.errors.map((error) => <li key={error.code}><strong>{error.code}</strong><span>{error.message}</span></li>)}</ul> : null}
          </DisclosurePanel>
        ) : null}
      </SectionPanel>
      <DisclosurePanel eyebrow="Engine scope" title="Available and gated engine surfaces" summary="The check remains reachable while broader engine actions stay closed.">
        <SurfaceGrid cards={[{
          label: "G1",
          title: "ResearchCore Engine",
          status: "Engine check available",
          tone: "available",
          detail: "The check can confirm local help-surface reachability only.",
          action: "Check engine"
        }, {
          label: "G2",
          title: "Research workflow",
          status: "Not connected",
          tone: "blocked",
          detail: "No general engine workflow, sidecar, workspace access, or research run action is exposed.",
          action: "Requires next build step",
          disabled: true
        }, {
          label: "G3",
          title: "Readiness",
          status: "Local only",
          tone: "neutral",
          detail: "Engine details belong in diagnostics so the normal workflow stays clean.",
          action: "Open readiness",
          target: "readiness"
        }]} onNavigate={onNavigate} onEngineCheck={onEngineCheck} />
      </DisclosurePanel>
    </div>
  );
}

function ReadinessPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack page-stack--calm">
      <FocusPanel eyebrow="Overview" title="Local preview, not a package" detail="The workbench shell is reviewable. Real work still needs workspace, data, logic, artifacts, and evidence connections." status="No package yet" tone="pending" />
      <DisclosurePanel eyebrow="Readiness map" title="Current setup sequence" summary="The current state remains transparent without filling the primary surface with every dependency.">
        <FlowMap items={setupFlow} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Preview state" title="Readiness actions" summary="Local preview and blocked package/workspace states remain available for review.">
        <SurfaceGrid cards={readinessCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Required areas" title="What must be connected" summary="These areas are intentionally visible so the app does not overstate current capability.">
        <RequirementList items={readinessRequirements} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Next best steps" title="Make one capability real at a time" summary="The next product step should connect workspace selection before data intake, logic, replay, or evidence surfaces.">
        <div className="next-step-list">
          {[
            "Connect workspace setup with explicit local access rules.",
            "Map dataset intake and capability metadata after workspace setup.",
            "Expose only reviewed engine actions when the bridge policy permits it.",
            "Keep package, installer, signing, and update work separate."
          ].map((item) => <p key={item}>{item}</p>)}
        </div>
      </DisclosurePanel>
    </div>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => getStoredTheme());
  const [activePage, setActivePage] = useState<PageId>("home");
  const [result, setResult] = useState<BridgeSmokeResponse | null>(null);
  const [invokeError, setInvokeError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("nullforge-theme", theme);
  }, [theme]);

  const selectedThemeLabel = useMemo(
    () => themeOptions.find((option) => option.id === theme)?.label ?? "Low-glare slate",
    [theme]
  );
  const active = pages.find((page) => page.id === activePage) ?? pages[0];

  async function runEngineCheck() {
    setIsRunning(true);
    setInvokeError(null);
    try {
      setResult(await invoke<BridgeSmokeResponse>("run_engine_cli_help_smoke"));
    } catch (error) {
      setInvokeError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsRunning(false);
    }
  }

  function handlePrimaryAction() {
    if (activePage === "engine") {
      void runEngineCheck();
    } else if (activePage === "home") {
      setActivePage("readiness");
    }
  }

  function renderActivePage() {
    if (activePage === "home") return <HomePage onNavigate={setActivePage} onEngineCheck={runEngineCheck} />;
    if (activePage === "data") return <DataPage onNavigate={setActivePage} />;
    if (activePage === "logic") return <LogicPage onNavigate={setActivePage} />;
    if (activePage === "replay") return <ReplayPage onNavigate={setActivePage} />;
    if (activePage === "evidence") return <EvidencePage onNavigate={setActivePage} />;
    if (activePage === "engine") return <EnginePage result={result} invokeError={invokeError} isRunning={isRunning} onEngineCheck={runEngineCheck} onNavigate={setActivePage} />;
    return <ReadinessPage onNavigate={setActivePage} />;
  }

  return (
    <main className="app-frame">
      <SideRail activePage={activePage} onNavigate={setActivePage} theme={theme} selectedThemeLabel={selectedThemeLabel} onThemeChange={setTheme} />
      <section className="workbench-main">
        <TopBar active={active} onNavigate={setActivePage} />
        <PageHeader page={active} onPrimary={handlePrimaryAction} />
        <section className="active-page" aria-label={active.label + " page"}>
          {renderActivePage()}
        </section>
      </section>
    </main>
  );
}
