import type { PageId } from "../data/appModel";
import type { WorkCard } from "../data/pageContent";
import { Button } from "./Button";
import { StatusChip } from "./StatusChip";

export function Card({
  card,
  onNavigate,
  onEngineCheck
}: {
  card: WorkCard;
  onNavigate?: (page: PageId) => void;
  onEngineCheck?: () => void;
}) {
  function handleAction() {
    if (card.disabled) return;
    if (card.intent === "engine-check" && onEngineCheck) {
      onEngineCheck();
      return;
    }
    if (card.target && onNavigate) {
      onNavigate(card.target);
    }
  }

  return (
    <article className={"work-card work-card--" + card.tone}>
      <div className="card-topline">
        <span className="card-label">{card.label}</span>
        <StatusChip status={card.status} tone={card.tone} />
      </div>
      <h3>{card.title}</h3>
      <p>{card.detail}</p>
      <Button variant={card.disabled ? "quiet" : "secondary"} disabled={card.disabled} onClick={handleAction}>
        {card.action}
      </Button>
    </article>
  );
}