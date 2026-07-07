import type { PageDefinition, PageId } from "../data/appModel";
import { artifactRequirements } from "../data/appModel";
import { replayCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { EmptyState } from "../ui/EmptyState";
import { CardGrid, PageHero, RequirementList } from "./pageParts";

export function ReplayPage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} />
      <DisclosurePanel eyebrow="Replay viewer" title="No replay session selected" summary="Case inspection appears only after a ResearchCore run produces replayable output.">
        <div className="replay-empty" aria-label="Replay viewer empty state">
          <div className="timeline-track"><span /></div>
          <div className="timeline-labels">
            <span>Known at</span>
            <span>Decision</span>
            <span>Outcome</span>
          </div>
          <p>No replay session is selected.</p>
        </div>
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Replay actions" title="Artifact requirements" summary="Replay actions stay visible in detail until real run artifacts exist.">
        <CardGrid cards={replayCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Selected replay" title="No case selected" summary="Run artifacts are required before the viewer can show time, decision, and outcome context.">
        <EmptyState title="No replay available" detail="Run artifacts are required before the viewer can show case context." action="Artifacts required" status="Waiting for artifacts" />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Boundary" title="Replay explains one case" summary="Aggregate evidence remains the decision surface.">
        <RequirementList items={artifactRequirements.slice(2, 5)} />
      </DisclosurePanel>
    </div>
  );
}