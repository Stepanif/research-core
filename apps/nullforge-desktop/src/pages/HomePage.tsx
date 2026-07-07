import type { PageDefinition, PageId } from "../data/appModel";
import { setupFlow } from "../data/appModel";
import { homeCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { CardGrid, FlowList, PageHero } from "./pageParts";

export function HomePage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} onPrimary={() => onNavigate("readiness")} />
      <DisclosurePanel eyebrow="Setup path" title="Work surfaces unlock in order" summary="Workspace first; artifacts and evidence only after real ResearchCore outputs exist.">
        <FlowList items={setupFlow} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Workbench areas" title="Secondary surfaces" summary="Data, logic, replay, evidence, engine, and readiness stay reachable without crowding the start surface.">
        <CardGrid cards={homeCards} onNavigate={onNavigate} />
      </DisclosurePanel>
    </div>
  );
}