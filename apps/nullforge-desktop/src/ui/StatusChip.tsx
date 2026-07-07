import { statusClass, type StatusTone } from "../data/appModel";

export function StatusChip({ status, tone }: { status: string; tone?: StatusTone }) {
  return <span className={"status-chip status-chip--" + (tone ?? statusClass(status))}>{status}</span>;
}