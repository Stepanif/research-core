import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { EmptyState } from "../ui/EmptyState";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

const evidenceInputs = ["Run output", "Controls", "Limitations", "Review decision"];

export function EvidencePage() {
  return (
    <PageCanvas page="evidence">
      <section className="split-surface split-surface--evidence">
        <Panel variant="glass" className="focus-card">
          <span className="eyebrow">Evidence readiness</span>
          <h2>No evidence card exists.</h2>
          <p>Evidence will appear only after ResearchCore artifacts, controls, and limitations are available.</p>
          <Badge label="Awaiting artifacts" tone="waiting" />
        </Panel>
        <EmptyState title="No evidence to review" detail="This shell does not invent results, provider data, model output, or decision quality." status="Evidence pending" />
      </section>
      <Disclosure title="Decision inputs" summary="Inputs stay visible as requirements, not as results.">
        <div className="evidence-inputs">
          {evidenceInputs.map((item) => <span key={item}>{item}</span>)}
        </div>
      </Disclosure>
    </PageCanvas>
  );
}