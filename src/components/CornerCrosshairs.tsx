const CORNERS = ['left-2.5 top-2', 'right-2.5 top-2', 'bottom-2 left-2.5', 'bottom-2 right-2.5'];

export function CornerCrosshairs() {
  return (
    <>
      {CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          className={`pointer-events-none absolute ${corner} select-none font-mono text-[11px] leading-none opacity-65`}
          style={{ color: 'var(--accent-gold)' }}
        >
          +
        </span>
      ))}
    </>
  );
}
