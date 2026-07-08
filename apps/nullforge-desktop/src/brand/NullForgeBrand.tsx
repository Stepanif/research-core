import logoReference from "../assets/owner_approved_nullforge_logo_reference.jpeg";

export function NullForgeBrand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "brand-lockup brand-lockup--compact" : "brand-lockup"} aria-label="NullForge">
      <img src={logoReference} alt="NullForge" className="brand-lockup__image" />
    </div>
  );
}