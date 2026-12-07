interface SectionHeaderProps {
  index: string;
  title: string;
  tamilTitle: string;
  note: string;
}

export function SectionHeader({ index, title, tamilTitle, note }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12">
      {/* Full-width horizontal hairline divider with gold diamond/star node */}
      <div className="relative mb-6 flex items-center">
        <span
          aria-hidden="true"
          className="relative z-10 inline-block h-2.5 w-2.5 rotate-45 border"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--accent-gold)',
          }}
        />
        <div
          aria-hidden="true"
          className="h-px flex-1"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        />
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2
            className="font-mono text-xs font-medium uppercase tracking-[0.14em] sm:text-[13px]"
            style={{ color: 'var(--accent-gold)' }}
          >
            {index} ·{' '}
            <span style={{ color: 'var(--text-primary)' }}>{title}</span>
          </h2>
          <span
            aria-hidden="true"
            className="font-mono text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            /
          </span>
          <span
            className="font-tamil text-sm font-normal sm:text-[15px]"
            style={{ color: 'var(--text-primary)', opacity: 0.55 }}
          >
            {tamilTitle}
          </span>
        </div>

        <p
          className="max-w-md text-xs leading-relaxed sm:text-[13px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {note}
        </p>
      </div>
    </div>
  );
}
