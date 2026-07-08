import type { Tone } from "../app/appState";
import { Badge } from "./Badge";

export function EmptyState({
  title,
  detail,
  status,
  tone = "waiting"
}: {
  title: string;
  detail: string;
  status: string;
  tone?: Tone;
}) {
  return (
    <section className="empty-state" aria-label={title}>
      <span className="empty-state__signal" aria-hidden="true" />
      <div>
        <Badge label={status} tone={tone} />
        <h3>{title}</h3>
        <p>{detail}</p>
      </div>
    </section>
  );
}