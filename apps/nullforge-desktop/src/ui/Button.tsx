import type { ReactNode } from "react";

export function Button({
  children,
  disabled,
  onClick,
  variant = "primary"
}: {
  children: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "quiet";
}) {
  return (
    <button type="button" className={"button button--" + variant} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}