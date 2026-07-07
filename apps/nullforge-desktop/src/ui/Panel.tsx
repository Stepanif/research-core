import type { ReactNode } from "react";

export function Panel({
  children,
  className = "",
  variant = "default"
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "hero" | "glass" | "quiet";
}) {
  return <section className={["panel", "panel--" + variant, className].filter(Boolean).join(" ")}>{children}</section>;
}