import { setupRequirements } from "../app/appState";
import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { EmptyState } from "../ui/EmptyState";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

export function DataPage() {
  return (
    <PageCanvas page="data">
      <section className="split-surface">
        <Panel variant="glass" className="focus-card">
          <span className="eyebrow">Workspace gate</span>
          <h2>No dataset surface opens before workspace access.</h2>
          <p>NullForge is not showing file lists, provider feeds, or imported metadata because that behavior is not connected.</p>
          <Badge label="Dataset intake closed" tone="closed" />
        </Panel>
        <EmptyState title="No dataset selected" detail="Connect workspace behavior before intake, metadata review, or capability mapping can appear." status="Waiting for data" />
      </section>
      <Disclosure title="Data requirements" summary="Secondary requirements are available here without crowding the page.">
        <div className="requirement-list">
          {setupRequirements.slice(0, 2).map((item) => (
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