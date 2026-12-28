/** The To_olT mark: a T and its underscore. Takes the text colour around it. */
export function BrandMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="To_olT logo">
      <path d="M12 16H88V32H46V84H30V32H12Z" fill="currentColor" /><rect x="54" y="68" width="34" height="16" rx="0" fill="var(--brand)" />
    </svg>
  );
}
