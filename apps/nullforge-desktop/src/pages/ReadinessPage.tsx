import type { PageDefinition, PageId } from "../data/appModel";
import { readinessRequirements, setupFlow } from "../data/appModel";
import { nextReadinessSteps, readinessCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { CardGrid, FlowList, PageHero, RequirementList } from "./pageParts";

export function ReadinessPage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} />
      <DisclosurePanel eyebrow="Readiness map" title="Current setup sequence" summary="The current state remains transparent without filling the primary surface with every dependency.">
        <FlowList items={setupFlow} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Local state" title="Readiness actions" summary="Local preview and closed package or workspace states remain available for review.">
        <CardGrid cards={readinessCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Required areas" title="What must be connected" summary="These areas stay visible so the app does not overstate current capability.">
        <RequirementList items={readinessRequirements} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Next steps" title="Make one capability real at a time" summary="Workspace setup should precede data intake, logic, replay, and evidence surfaces.">
        <div className="next-step-list">
          {nextReadinessSteps.map((item) => <p key={item}>{item}</p>)}
        </div>
      </DisclosurePanel>
    </div>
  );
}