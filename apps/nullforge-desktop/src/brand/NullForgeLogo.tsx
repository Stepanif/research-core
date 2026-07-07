export function NullForgeLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "nullforge-logo nullforge-logo--compact" : "nullforge-logo"} aria-label="NullForge">
      <svg className="nullforge-logo__mark" viewBox="0 0 64 64" role="img" aria-label="NullForge mark">
        <defs>
          <linearGradient id="nullforge-mark-fill" x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--accent-teal)" />
            <stop offset="0.55" stopColor="var(--accent-blue)" />
            <stop offset="1" stopColor="var(--accent-violet)" />
          </linearGradient>
          <linearGradient id="nullforge-mark-stroke" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--accent-blue)" />
            <stop offset="1" stopColor="var(--accent-brass)" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="54" height="54" rx="14" fill="var(--mark-bg)" stroke="url(#nullforge-mark-stroke)" strokeWidth="1.5" />
        <path d="M16 46V18h8l17 26V18h8v28h-8L24 21v25h-8Z" fill="url(#nullforge-mark-fill)" />
        <path d="M31 18h19v8H37v6h11v8H31V18Z" fill="var(--mark-cut)" opacity="0.78" />
        <path d="M35 17h16v6H41v7h9v6h-9v10h-6V17Z" fill="url(#nullforge-mark-fill)" opacity="0.92" />
      </svg>
      <span className="nullforge-logo__wordmark">
        <strong>NullForge</strong>
        <span>Local research workbench</span>
      </span>
    </div>
  );
}