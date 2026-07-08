import { setupRequirements } from "../app/appState";
import type { PageId } from "../app/appState";
import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

export function HomePage({ onNavigate, onRunEngineCheck }: { onNavigate: (page: PageId) => void; onRunEngineCheck: () => void }) {
  return (
    <PageCanvas page="home" onPrimary={() => onNavigate("readiness")} onSecondary={onRunEngineCheck}>
      <section className="home-focus">
        <Panel variant="glass" className="focus-card focus-card--wide">
          <span className="eyebrow">Current state</span>
          <h2>Start with readiness, not research execution.</h2>
          <p>The local shell is reviewable. Workspace, data, logic, replay, and evidence remain gated until their foundations exist.</p>
          <div className="focus-card__badges">
            <Badge label="No workspace selected" tone="closed" />
            <Badge label="Engine check available" tone="available" />
          </div>
        </Panel>
        <Panel variant="quiet" className="compact-action-card">
          <span className="eyebrow">Best next action</span>
          <strong>Review the readiness map before any setup work.</strong>
          <button type="button" className="text-button text-button--block" onClick={() => onNavigate("readiness")}>Open readiness</button>
        </Panel>
      </section>
      <Disclosure title="Setup sequence" summary="Workspace first, then data, logic, artifacts, and evidence.">
        <div className="requirement-timeline">
          {setupRequirements.slice(0, 5).map((item, index) => (
            <article className="timeline-item" key={item.label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{item.label}</strong>
                <p>{item.detail}</p>
              </div>
              <Badge label={item.state} tone={item.tone} />
            </article>
          ))}
        </div>
      </Disclosure>
    </PageCanvas>
  );
}