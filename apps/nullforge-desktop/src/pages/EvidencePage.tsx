import type { PageDefinition, PageId } from "../data/appModel";
import { artifactRequirements } from "../data/appModel";
import { decisionStates, evidenceCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { CardGrid, PageHero, RequirementList } from "./pageParts";

export function EvidencePage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} />
      <DisclosurePanel eyebrow="Evidence actions" title="Evidence card requirements" summary="Decision support remains available as detail, not as unearned output.">
        <CardGrid cards={evidenceCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Requirements" title="Decision inputs" summary="Every evidence card should be backed by reviewable artifacts.">
        <RequirementList items={artifactRequirements} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Decision states" title="Review outcomes remain closed" summary="Available labels describe workflow posture, not performance or product quality.">
        <div className="decision-strip">
          {decisionStates.map((state) => (
            <span key={state}>{state}</span>
          ))}
        </div>
      </DisclosurePanel>
    </div>
  );
}