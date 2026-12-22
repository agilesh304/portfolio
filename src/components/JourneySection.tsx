import { useMemo, useState } from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import {
  CERTIFICATIONS,
  JOURNEY_MILESTONES,
  TECH_STACK,
} from '../data/journey';
import { GithubActivityCard } from './GithubActivityCard';
import { SectionHeader } from './SectionHeader';

type MobileStackFilter = 'All' | 'Core' | 'ML & Data' | 'Product' | 'Shipped';

const MOBILE_STACK_FILTERS: { id: MobileStackFilter; label: string; categoryLabel?: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Core', label: 'Core', categoryLabel: 'CORE LANGUAGES' },
  { id: 'ML & Data', label: 'ML & Data', categoryLabel: 'ML & DATA' },
  {
    id: 'Product',
    label: 'Product & AI Dev',
    categoryLabel: 'PRODUCT & AI-ASSISTED DEV (VIBE CODING)',
  },
  { id: 'Shipped', label: 'Shipped', categoryLabel: 'SHIPPED STACK (AI-ASSISTED)' },
];

export function JourneySection() {
  const [showAllMilestones, setShowAllMilestones] = useState(false);
  const [mobileStackFilter, setMobileStackFilter] = useState<MobileStackFilter>('ML & Data');

  const mobileStackCategories = useMemo(() => {
    if (mobileStackFilter === 'All') {
      return TECH_STACK;
    }
    const filterDef = MOBILE_STACK_FILTERS.find((f) => f.id === mobileStackFilter);
    return TECH_STACK.filter((cat) => cat.label === filterDef?.categoryLabel);
  }, [mobileStackFilter]);

  return (
    <section
      id="journey"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 pt-2 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="03"
        title="JOURNEY & STACK"
        tamilTitle="பயணம்"
        note="Verified milestones, tech stack & coding footprint."
      />

      {/* Top Row: 12-Column Split (7 cols Timeline + Certs | 5 cols Tech Stack + Current Focus) */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left 7 Columns: Orbital Milestones Timeline & Certifications */}
        <div className="flex min-w-0 flex-col justify-between gap-6 sm:gap-8 lg:col-span-7">
          <div>
            <ol
              className="relative ml-2 space-y-6 border-l pl-6 sm:pl-7"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {JOURNEY_MILESTONES.map((item, idx) => (
                <li
                  key={item.id}
                  className={`relative ${
                    idx >= 3 && !showAllMilestones ? 'hidden md:list-item' : ''
                  }`}
                >
                  {/* Geometric Star/Diamond Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 inline-block h-2.5 w-2.5 rotate-45 border sm:-left-[33px]"
                    style={{
                      backgroundColor: item.flagship
                        ? 'var(--accent-gold)'
                        : 'var(--bg-canvas)',
                      borderColor: item.flagship
                        ? 'var(--accent-gold)'
                        : 'var(--border-strong)',
                    }}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
                      style={{
                        color: item.flagship ? 'var(--accent-gold)' : 'var(--text-muted)',
                      }}
                    >
                      {item.date}
                    </span>

                    {item.badge && (
                      <span
                        className="rounded-sm border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em]"
                        style={
                          item.badge.tone === 'gold'
                            ? {
                                borderColor: 'var(--border-strong)',
                                backgroundColor: 'var(--gold-wash)',
                                color: 'var(--accent-gold)',
                              }
                            : {
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--ink-wash)',
                                color: 'var(--accent-ink)',
                              }
                        }
                      >
                        {item.badge.label}
                      </span>
                    )}
                  </div>

                  <h3
                    className="mt-1 font-display text-base font-semibold tracking-tight sm:text-lg"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h3>

                  <div
                    className="mt-0.5 font-mono text-[11px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.organization}
                  </div>

                  <p
                    className="mt-1.5 text-xs leading-relaxed sm:text-[13px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Mobile-only Progressive Disclosure Toggle */}
            <div className="mt-4 pl-2 md:hidden">
              <button
                type="button"
                onClick={() => setShowAllMilestones((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-gold)',
                }}
              >
                {showAllMilestones
                  ? 'Show less −'
                  : `Show ${JOURNEY_MILESTONES.length - 3} earlier milestones +`}
              </button>
            </div>
          </div>

          {/* Verified Certifications Strip */}
          <div>
            <div
              className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
              style={{ color: 'var(--text-muted)' }}
            >
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
              <span>VERIFIED CERTIFICATIONS</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-lg border p-3.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="font-display text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cert.title}
                    </div>
                    <Award
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-gold)' }}
                    />
                  </div>
                  <div
                    className="mt-1 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {cert.credential}
                  </div>
                  <div
                    className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {cert.issuer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Categorized Tech Stack Matrix + Current Focus */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div
            className="rounded-xl border p-4 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="border-b pb-3 font-display text-sm font-semibold tracking-tight"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              Technical Stack
            </div>

            {/* Mobile-only Interactive Category Filter (< md) */}
            <div className="mt-3.5 md:hidden">
              <div
                role="tablist"
                aria-label="Filter tech stack by category"
                className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1"
              >
                {MOBILE_STACK_FILTERS.map((filter) => {
                  const active = mobileStackFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMobileStackFilter(filter.id)}
                      className="shrink-0 whitespace-nowrap rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] transition-colors duration-150 cursor-pointer"
                      style={{
                        borderColor: active
                          ? 'var(--border-strong)'
                          : 'var(--border-subtle)',
                        backgroundColor: active ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                        color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      }}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 space-y-4">
                {mobileStackCategories.map((category) => (
                  <div key={category.label}>
                    <div
                      className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {category.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((item) => (
                        <span
                          key={item.name}
                          className="rounded-sm border px-2.5 py-1 font-mono text-[11px]"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: item.core
                              ? 'var(--border-strong)'
                              : 'var(--border-subtle)',
                            color: item.core
                              ? 'var(--text-primary)'
                              : 'var(--text-secondary)',
                          }}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Full 4-Row Category Matrix (md+) */}
            <div className="mt-4 hidden space-y-4 md:block">
              {TECH_STACK.map((category) => (
                <div key={category.label}>
                  <div
                    className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {category.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item.name}
                        className="rounded-sm border px-2.5 py-1 font-mono text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: item.core
                            ? 'var(--border-strong)'
                            : 'var(--border-subtle)',
                          color: item.core
                            ? 'var(--text-primary)'
                            : 'var(--text-secondary)',
                        }}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-5 border-t pt-3.5 font-mono text-[10px] leading-relaxed"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              Focus areas:{' '}
              <span style={{ color: 'var(--text-secondary)' }}>
                Applied AI · Product &amp; UI/UX · AI-Assisted Development
              </span>
            </div>
          </div>

          {/* Currently Exploring */}
          <div
            className="rounded-xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="border-b pb-3 font-display text-sm font-semibold tracking-tight"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              Currently Exploring
            </div>

            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: 'var(--gold-fill)' }}
                />
                <div className="text-xs leading-relaxed sm:text-[13px]">
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    Applied AI &amp; ML Systems
                  </span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>
                    — Practical predictive models and end-to-end pipelines
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: 'var(--gold-fill)' }}
                />
                <div className="text-xs leading-relaxed sm:text-[13px]">
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    Full-Stack Product Engineering
                  </span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>
                    — FastAPI, Supabase &amp; responsive React interfaces
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: 'var(--gold-fill)' }}
                />
                <div className="text-xs leading-relaxed sm:text-[13px]">
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    Rapid Prototyping (&ldquo;Vibe Coding&rdquo;)
                  </span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>
                    — Taking sketches and ideas quickly to usable software
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Row: Live Coding Footprint */}
      <div className="mt-8 min-w-0">
        <GithubActivityCard />
      </div>
    </section>
  );
}
