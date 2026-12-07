import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MVIT_FEATURES, MVIT_STACK, NFC_STACK } from '../data/projects';
import { MvitLeaderboardWidget } from './MvitLeaderboardWidget';
import { NfcFlowWidget } from './NfcFlowWidget';
import { SectionHeader } from './SectionHeader';

interface ShippedWorkProps {
  onOpenCaseStudy: (id: 'mvit-code' | 'nfc-menu') => void;
}

type CardTab = 'overview' | 'preview';

function CardCornerCrosshairs() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2.5 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2.5 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
    </>
  );
}

interface MobileSegmentedTabsProps {
  layoutGroupId: string;
  activeTab: CardTab;
  previewLabel: string;
  onChange: (tab: CardTab) => void;
  prefersReducedMotion: boolean | null;
}

function MobileSegmentedTabs({
  layoutGroupId,
  activeTab,
  previewLabel,
  onChange,
  prefersReducedMotion,
}: MobileSegmentedTabsProps) {
  const options: { id: CardTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'preview', label: previewLabel },
  ];

  return (
    <div
      role="tablist"
      aria-label="Project card view"
      className="mt-4 grid grid-cols-2 gap-1 rounded-lg border p-1 lg:hidden"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {options.map((opt) => {
        const isActive = activeTab === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className="relative rounded-md px-2.5 py-2 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer"
            style={{
              color: isActive ? '#0B0D13' : 'var(--text-secondary)',
            }}
          >
            {isActive && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : layoutGroupId}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-md"
                style={{ backgroundColor: 'var(--accent-gold)' }}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ShippedWork({ onOpenCaseStudy }: ShippedWorkProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mvitTab, setMvitTab] = useState<CardTab>('overview');
  const [nfcTab, setNfcTab] = useState<CardTab>('overview');

  return (
    <section
      id="work"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 pt-4 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="01"
        title="SHIPPED WORK"
        tamilTitle="படைப்புகள்"
        note="Real problems, built to ship — not tutorial clones."
      />

      <div className="space-y-6 sm:space-y-10">
        {/* Project 01: Flagship MVIT CODE (7 cols left / 5 cols right on lg+) */}
        <article
          className="group relative min-w-0 rounded-xl border p-4 transition-colors duration-200 sm:p-6 lg:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-strong)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
          }}
        >
          <CardCornerCrosshairs />

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
            {/* Header Block (Meta + Title + Subtitle) */}
            <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--gold-wash)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-gold)' }}
                  />
                  FLAGSHIP · LIVE
                </span>

                <span
                  className="font-mono text-[11px] uppercase tracking-[0.1em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  PROJECT LEAD · BYTEBREAKERS
                </span>
              </div>

              <h3
                className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-[1.85rem]"
                style={{ color: 'var(--text-primary)' }}
              >
                MVIT CODE
              </h3>
              <p
                className="mt-0.5 font-mono text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--accent-ink)' }}
              >
                Campus Coding Performance Platform
              </p>

              {/* Mobile Segmented Control */}
              <MobileSegmentedTabs
                layoutGroupId="mvit-mobile-tab"
                activeTab={mvitTab}
                previewLabel="Live Leaderboard ✦"
                onChange={setMvitTab}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Overview Body */}
            <div
              className={`${
                mvitTab === 'overview' ? 'flex' : 'hidden'
              } mt-4 min-w-0 flex-col justify-between lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-4 lg:flex`}
            >
              <div>
                <p
                  className="max-w-2xl text-sm leading-[1.68] sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Built to bring campus-wide visibility to student competitive programming
                  activity—combining platform profile integration, automated activity tracking
                  workflows, department-wise rankings, and institutional monitoring.
                </p>

                {/* Verified Feature Grid (2x2) */}
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:mt-5 sm:grid-cols-2 sm:gap-2.5">
                  {MVIT_FEATURES.map((feature, idx) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-md border px-3 py-2 text-xs leading-snug sm:text-[13px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span
                        className="mt-0.5 font-mono text-[10px]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Evolution Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
                  {MVIT_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border px-2.5 py-1 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  <span
                    className="font-mono text-[11px] italic"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    (migrated from Firebase/Firestore)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                <a
                  href="https://bb-campus-platform.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm px-4 text-sm font-medium transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--cta-primary-bg)',
                    color: 'var(--cta-primary-text)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--cta-primary-hover)';
                    e.currentTarget.style.color = '#0B0D13';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--cta-primary-bg)';
                    e.currentTarget.style.color = 'var(--cta-primary-text)';
                  }}
                >
                  <span>Visit Live App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('mvit-code')}
                  className="inline-flex h-10 items-center gap-2 rounded-sm border px-4 text-sm font-medium transition-colors duration-150 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-canvas)';
                  }}
                >
                  <span>Read Architecture Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                </button>
              </div>
            </div>

            {/* Interactive Leaderboard Preview */}
            <div
              className={`${
                mvitTab === 'preview' ? 'block' : 'hidden'
              } mt-4 min-w-0 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:block`}
            >
              <MvitLeaderboardWidget />
            </div>
          </div>
        </article>

        {/* Project 02: NFC Smart Restaurant Menu Ordering System (Reversed 5 left / 7 right on lg+) */}
        <article
          className="group relative min-w-0 rounded-xl border p-4 transition-colors duration-200 sm:p-6 lg:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-strong)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
          }}
        >
          <CardCornerCrosshairs />

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
            {/* Header Block (Meta + Title) */}
            <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  TEAM LEADER · MAR–APR 2025
                </span>
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.1em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  WEB + HARDWARE WORKFLOW
                </span>
              </div>

              <h3
                className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]"
                style={{ color: 'var(--text-primary)' }}
              >
                NFC Smart Restaurant Menu Ordering System
              </h3>

              {/* Mobile Segmented Control */}
              <MobileSegmentedTabs
                layoutGroupId="nfc-mobile-tab"
                activeTab={nfcTab}
                previewLabel="4-Step Simulator ✦"
                onChange={setNfcTab}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Interactive 4-Step NFC Widget (Left 5 cols on desktop) */}
            <div
              className={`${
                nfcTab === 'preview' ? 'block' : 'hidden'
              } mt-4 min-w-0 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:block`}
            >
              <NfcFlowWidget />
            </div>

            {/* Overview Body (Right 7 cols on desktop) */}
            <div
              className={`${
                nfcTab === 'overview' ? 'flex' : 'hidden'
              } mt-4 min-w-0 flex-col justify-between lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:mt-3.5 lg:flex`}
            >
              <div>
                <p
                  className="max-w-2xl text-sm leading-[1.68] sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Eliminates paper menu delays and manual order handoffs by pairing contactless
                  table NFC tags with a real-time React + Firebase ordering workflow synced
                  directly to the kitchen.
                </p>

                {/* Two-Column Estimated Workflow Impact Boxes (Side-by-side even on mobile) */}
                <div className="mt-4 sm:mt-5">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div
                      className="rounded-lg border p-3 sm:p-3.5"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div
                        className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        ~30%
                      </div>
                      <div
                        className="mt-1 text-xs font-medium leading-snug sm:text-[13px]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Faster order processing{' '}
                        <span
                          className="block font-normal italic sm:inline"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          (project estimate)
                        </span>
                      </div>
                    </div>

                    <div
                      className="rounded-lg border p-3 sm:p-3.5"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div
                        className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        ~80%
                      </div>
                      <div
                        className="mt-1 text-xs font-medium leading-snug sm:text-[13px]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Less kitchen miscommunication{' '}
                        <span
                          className="block font-normal italic sm:inline"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          (project estimate)
                        </span>
                      </div>
                    </div>
                  </div>

                  <p
                    className="mt-2 font-mono text-[10px] leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Project workflow estimates based on prototype testing, not independently
                    audited production benchmarks.
                  </p>
                </div>

                {/* Stack Pills */}
                <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
                  {NFC_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border px-2.5 py-1 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('nfc-menu')}
                  className="inline-flex h-10 items-center gap-2 rounded-sm border px-4 text-sm font-medium transition-colors duration-150 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-canvas)';
                  }}
                >
                  <span>Inspect System Flow &amp; Notes</span>
                  <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
