import type { Tone } from "../app/appState";

export function Badge({ label, tone = "neutral" }: { label: string; tone?: Tone }) {
  return <span className={"badge badge--" + tone}>{label}</span>;
}