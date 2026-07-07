import type { PageDefinition, PageId } from "../data/appModel";
import { artifactRequirements } from "../data/appModel";
import { dataCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { EmptyState } from "../ui/EmptyState";
import { CardGrid, PageHero, QuietNote, RequirementList } from "./pageParts";

export function DataPage({ page, onNavigate }: { page: PageDefinition; onNavigate: (page: PageId) => void }) {
  return (
    <div className="page-stack">
      <PageHero page={page} />
      <DisclosurePanel eyebrow="Dataset path" title="Workspace setup path" summary="The data path remains visible while unavailable actions stay below the primary surface.">
        <CardGrid cards={dataCards} onNavigate={onNavigate} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Capability map" title="Waiting for accepted metadata" summary="Capability mapping should be derived from actual dataset metadata after intake exists.">
        <RequirementList items={artifactRequirements.slice(0, 2)} />
      </DisclosurePanel>
      <DisclosurePanel eyebrow="Intake tasks" title="No active tasks" summary="No import, scan, or mutation task is running in this local state.">
        <EmptyState title="No dataset selected" detail="Dataset intake waits for workspace access and a connected import path." action="Workspace required" status="Waiting for data" />
        <QuietNote>Data intake remains unavailable until workspace behavior is explicitly connected.</QuietNote>
      </DisclosurePanel>
    </div>
  );
}