import { setupRequirements } from "../app/appState";
import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

export function ReadinessPage() {
  return (
    <PageCanvas page="readiness">
      <Panel variant="glass" className="readiness-map">
        <div>
          <span className="eyebrow">State map</span>
          <h2>Local shell review is available. Product capabilities remain gated.</h2>
          <p>This page keeps current availability clear without claiming workspace, data, evidence, package, or release readiness.</p>
        </div>
        <div className="readiness-key">
          <Badge label="Local only" tone="neutral" />
          <Badge label="No package yet" tone="waiting" />
        </div>
      </Panel>
      <Disclosure title="Closed capabilities" summary="A compact record of what must be connected later." defaultOpen>
        <div className="requirement-list">
          {setupRequirements.map((item) => (
            <article className="requirement-row" key={item.label}>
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