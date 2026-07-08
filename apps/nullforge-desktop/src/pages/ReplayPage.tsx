import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { EmptyState } from "../ui/EmptyState";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

export function ReplayPage() {
  return (
    <PageCanvas page="replay">
      <Panel variant="glass" className="replay-stage">
        <div className="replay-rail" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <span className="eyebrow">Case inspection</span>
          <h2>No replay session is selected.</h2>
          <p>Replay will inspect one recorded case after artifacts exist. It is not an aggregate evidence surface.</p>
          <Badge label="Waiting for artifacts" tone="waiting" />
        </div>
      </Panel>
      <Disclosure title="Artifact requirements" summary="Replay remains unavailable until run output exists.">
        <EmptyState title="No replay available" detail="A recorded run artifact is required before timeline, decision, and outcome context can appear." status="Artifacts required" />
      </Disclosure>
    </PageCanvas>
  );
}