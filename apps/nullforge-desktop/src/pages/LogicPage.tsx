import type { PageDefinition, PageId } from "../data/appModel";
import { artifactRequirements } from "../data/appModel";
import { logicCards, logicNodes } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { CardGrid, PageHero, QuietNote, RequirementList } from "./pageParts";

export function LogicPage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} />
      <DisclosurePanel eyebrow="Logic canvas" title="Builder structure" summary="The builder shape is preserved as secondary detail, not as an active workflow.">
        <div className="logic-map" aria-label="Logic structure">
          {logicNodes.map((node) => (
            <article className="logic-node" key={node.label}>
              <strong>{node.label}</strong>
              <span>{node.status}</span>
            </article>
          ))}
        </div>
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Action detail" title="Logic actions and boundaries" summary="Unavailable setup actions stay reachable without occupying the primary surface.">
        <CardGrid cards={logicCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Builder requirements" title="What must exist before a run" summary="Structure comes before execution; execution is not connected here.">
        <RequirementList items={artifactRequirements.slice(1, 5)} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Details" title="LogicCard boundary" summary="Logic should become a reviewable card before compile and test-plan steps are exposed.">
        <QuietNote>No generated logic, model output, or run result is shown in this shell.</QuietNote>
      </DisclosurePanel>
    </div>
  );
}