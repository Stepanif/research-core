import { Button } from "./Button";
import { StatusChip } from "./StatusChip";
import type { StatusTone } from "../data/appModel";

export function EmptyState({
  title,
  detail,
  action,
  status,
  tone = "pending"
}: {
  title: string;
  detail: string;
  action: string;
  status: string;
  tone?: StatusTone;
}) {
  return (
    <section className="empty-state" aria-label={title}>
      <span className="empty-state__mark" aria-hidden="true" />
      <div>
        <StatusChip status={status} tone={tone} />
        <h2>{title}</h2>
        <p>{detail}</p>
      </div>
      <Button variant="quiet" disabled>
        {action}
      </Button>
    </section>
  );
}