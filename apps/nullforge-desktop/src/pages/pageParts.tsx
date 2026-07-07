import type { PageId, FlowStep, PageDefinition, Requirement } from "../data/appModel";
import type { WorkCard } from "../data/pageContent";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { StatusChip } from "../ui/StatusChip";

export function PageHero({ page, onPrimary }: { page: PageDefinition; onPrimary?: () => void }) {
  return (
    <section className="page-hero" aria-labelledby={page.id + "-title"}>
      <div className="page-hero__copy">
        <span className="eyebrow">{page.eyebrow}</span>
        <h1 id={page.id + "-title"}>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
      <aside className="page-hero__action" aria-label="Page state">
        <StatusChip status={page.status} tone={page.tone} />
        <strong>{page.next}</strong>
        <Button disabled={page.primaryDisabled} onClick={page.primaryDisabled ? undefined : onPrimary}>
          {page.primaryLabel}
        </Button>
      </aside>
    </section>
  );
}

export function FlowList({ items }: { items: FlowStep[] }) {
  return (
    <div className="flow-list" aria-label="Setup sequence">
      {items.map((item, index) => (
        <article className={"flow-item flow-item--" + item.tone} key={item.label}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>{item.label}</strong>
            <StatusChip status={item.status} tone={item.tone} />
            <p>{item.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function RequirementList({ items }: { items: Requirement[] }) {
  return (
    <div className="requirement-list" role="list">
      {items.map((item) => (
        <article className="requirement-row" role="listitem" key={item.label}>
          <div>
            <strong>{item.label}</strong>
            <p>{item.detail}</p>
          </div>
          <StatusChip status={item.status} tone={item.tone} />
        </article>
      ))}
    </div>
  );
}

export function CardGrid({
  cards,
  onNavigate,
  onEngineCheck
}: {
  cards: WorkCard[];
  onNavigate?: (page: PageId) => void;
  onEngineCheck?: () => void;
}) {
  return (
    <section className="card-grid" aria-label="Secondary actions">
      {cards.map((card) => (
        <Card card={card} key={card.label + card.title} onNavigate={onNavigate} onEngineCheck={onEngineCheck} />
      ))}
    </section>
  );
}

export function QuietNote({ children }: { children: string }) {
  return <p className="quiet-note">{children}</p>;
}