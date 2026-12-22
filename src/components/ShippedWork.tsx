import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LIVE_URLS } from '../data/profile';
import {
  MVIT_FEATURES,
  MVIT_STACK,
  NEET_STACK,
  NFC_STACK,
  WORLD_FEATURES,
  WORLD_STACK,
  type CaseStudyId,
} from '../data/projects';
import type { ThemeMode } from '../types/theme';
import { CampusMapWidget } from './CampusMapWidget';
import { CornerCrosshairs } from './CornerCrosshairs';
import { MvitLeaderboardWidget } from './MvitLeaderboardWidget';
import { SectionHeader } from './SectionHeader';

interface ShippedWorkProps {
  theme: ThemeMode;
  onOpenCaseStudy: (id: CaseStudyId) => void;
}

type CardTab = 'overview' | 'preview';

const CARD_CLASS =
  'relative min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6';

interface MobileSegmentedTabsProps {
  layoutGroupId: string;
  activeTab: CardTab;
  previewLabel: string;
  onChange: (tab: CardTab) => void;
}

function MobileSegmentedTabs({
  layoutGroupId,
  activeTab,
  previewLabel,
  onChange,
}: MobileSegmentedTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const options: { id: CardTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'preview', label: previewLabel },
  ];

  return (
    <div
      role="group"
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
            aria-pressed={isActive}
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
                style={{ backgroundColor: 'var(--gold-fill)' }}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function StackPills({ items, note }: { items: string[]; note?: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {items.map((tech) => (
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
      {note && (
        <span className="font-mono text-[11px] italic" style={{ color: 'var(--text-muted)' }}>
          {note}
        </span>
      )}
    </div>
  );
}

function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[var(--cta-primary-bg)] px-3.5 text-sm sm:px-4 font-medium text-[var(--cta-primary-text)] transition-colors duration-150 hover:bg-[var(--cta-primary-hover)] hover:text-[#0B0D13]"
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

const SECONDARY_CLASS =
  'inline-flex h-10 items-center gap-2 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm sm:px-4 font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] cursor-pointer';

function CaseStudyButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={SECONDARY_CLASS}>
      <span>{children}</span>
      <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
    </button>
  );
}

interface FlagshipCardProps {
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  features: string[];
  stack: string[];
  stackNote?: string;
  liveUrl: string;
  liveLabel: string;
  previewLabel: string;
  preview: ReactNode;
  /** Puts the preview on the left on desktop */
  mirrored?: boolean;
  onOpenCaseStudy: () => void;
}

function FlagshipCard({
  title,
  subtitle,
  role,
  summary,
  features,
  stack,
  stackNote,
  liveUrl,
  liveLabel,
  previewLabel,
  preview,
  mirrored = false,
  onOpenCaseStudy,
}: FlagshipCardProps) {
  const [tab, setTab] = useState<CardTab>('overview');
  const textColumn = mirrored ? 'lg:col-start-6' : 'lg:col-start-1';
  const previewColumn = mirrored ? 'lg:col-start-1' : 'lg:col-start-8';

  return (
    <article className={`${CARD_CLASS} lg:p-8`}>
      <CornerCrosshairs />

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8">
        <div className={`min-w-0 lg:col-span-7 lg:row-start-1 ${textColumn}`}>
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
                style={{ backgroundColor: 'var(--gold-fill)' }}
              />
              FLAGSHIP · LIVE
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.1em]"
              style={{ color: 'var(--text-muted)' }}
            >
              {role}
            </span>
          </div>

          <h3
            className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-[1.85rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>
          <p
            className="mt-0.5 font-mono text-xs uppercase tracking-[0.08em]"
            style={{ color: 'var(--accent-ink)' }}
          >
            {subtitle}
          </p>

          <MobileSegmentedTabs
            layoutGroupId={`${title}-mobile-tab`}
            activeTab={tab}
            previewLabel={previewLabel}
            onChange={setTab}
          />
        </div>

        <div
          className={`${
            tab === 'overview' ? 'flex' : 'hidden'
          } mt-4 min-w-0 flex-col lg:col-span-7 lg:row-start-2 lg:flex ${textColumn}`}
        >
          <p
            className="max-w-2xl text-sm leading-[1.68] sm:text-[15px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {summary}
          </p>

          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:mt-5 sm:grid-cols-2 sm:gap-y-2.5">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-[13px] leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: 'var(--gold-fill)' }}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <StackPills items={stack} note={stackNote} />

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 sm:gap-3">
            <PrimaryLink href={liveUrl}>{liveLabel}</PrimaryLink>
            <CaseStudyButton onClick={onOpenCaseStudy}>Case Study</CaseStudyButton>
          </div>
        </div>

        <div
          className={`${
            tab === 'preview' ? 'block' : 'hidden'
          } mt-4 min-w-0 lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:block ${previewColumn}`}
        >
          {preview}
        </div>
      </div>
    </article>
  );
}

interface CompactCardProps {
  meta: string;
  title: string;
  summary: string;
  stack: string[];
  actions: ReactNode;
  children: ReactNode;
}

function CompactCard({ meta, title, summary, stack, actions, children }: CompactCardProps) {
  return (
    <article className={`${CARD_CLASS} flex flex-col`}>
      <CornerCrosshairs />
      <div
        className="font-mono text-[11px] uppercase tracking-[0.1em]"
        style={{ color: 'var(--text-muted)' }}
      >
        {meta}
      </div>
      <h3
        className="mt-2.5 font-display text-xl font-semibold tracking-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p className="mt-2 text-sm leading-[1.65]" style={{ color: 'var(--text-secondary)' }}>
        {summary}
      </p>
      {children}
      <StackPills items={stack} />
      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">{actions}</div>
    </article>
  );
}

const NFC_ESTIMATES = [
  { value: '~30%', label: 'faster order processing' },
  { value: '~80%', label: 'fewer kitchen mix-ups' },
];

const NEET_FACTS = [
  { value: '72', label: 'NMC chapters, in 227 small chunks' },
  { value: '1-3-7-21', label: 'day recall schedule for each chunk' },
];

function FactRow({ facts, note }: { facts: { value: string; label: string }[]; note: string }) {
  return (
    <div className="mt-4">
      <dl className="grid grid-cols-2 gap-4 border-y py-3" style={{ borderColor: 'var(--border-subtle)' }}>
        {facts.map((fact) => (
          <div key={fact.value} className="flex flex-col-reverse justify-end">
            <dt className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>
              {fact.label}
            </dt>
            <dd
              className="font-display text-lg font-semibold tracking-tight"
              style={{ color: 'var(--accent-gold)' }}
            >
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        {note}
      </p>
    </div>
  );
}

export function ShippedWork({ theme, onOpenCaseStudy }: ShippedWorkProps) {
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
        <FlagshipCard
          title="MVIT World"
          subtitle="Browser-Based 3D Campus"
          role="Creator & Lead Developer"
          summary="A 3D replica of the MVIT campus that opens in a browser tab. Walk the grounds with other students, stop at the canteen, and challenge someone to a match. Built with a peer dev team to run on phones and low-end laptops."
          features={WORLD_FEATURES}
          stack={WORLD_STACK}
          liveUrl={LIVE_URLS.mvitWorld}
          liveLabel="Enter World"
          previewLabel="Campus Map ✦"
          preview={<CampusMapWidget theme={theme} />}
          onOpenCaseStudy={() => onOpenCaseStudy('mvit-world')}
        />

        <FlagshipCard
          mirrored
          title="MVIT CODE"
          subtitle="Campus Coding Performance Platform"
          role="Project Lead · ByteBreakers"
          summary="One place to see how students across the campus are doing in competitive programming. It links their coding profiles, tracks activity, and ranks departments, so nobody has to keep a spreadsheet."
          features={MVIT_FEATURES}
          stack={MVIT_STACK}
          stackNote="(migrated from Firebase/Firestore)"
          liveUrl={LIVE_URLS.mvitCode}
          liveLabel="Visit Live App"
          previewLabel="Sample Board ✦"
          preview={<MvitLeaderboardWidget />}
          onOpenCaseStudy={() => onOpenCaseStudy('mvit-code')}
        />

        <div>
          <h3
            className="mb-4 font-display text-base font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Also shipped
          </h3>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CompactCard
              meta="Team Leader · Mar–Apr 2025"
              title="NFC Smart Restaurant Menu"
              summary="Tap a table tag, order from the browser, and the ticket shows up in the kitchen. No app to install, and no order passed along by word of mouth."
              stack={NFC_STACK}
              actions={
                <CaseStudyButton onClick={() => onOpenCaseStudy('nfc-menu')}>
                  Try the 4-Step Flow
                </CaseStudyButton>
              }
            >
              <FactRow
                facts={NFC_ESTIMATES}
                note="Project estimates from prototype testing, not audited results."
              />
            </CompactCard>

            <CompactCard
              meta="Offline-First Web App"
              title="NEET Pace"
              summary="A study tracker for NEET 2027 that forgives a missed day. It works offline, needs no account, and keeps everything on the student’s own device."
              stack={NEET_STACK}
              actions={
                <>
                  <PrimaryLink href={LIVE_URLS.neetPace}>Open NEET Pace</PrimaryLink>
                  <a
                    href="https://github.com/agilesh304/neet-pace"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_CLASS}
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                  </a>
                </>
              }
            >
              <FactRow facts={NEET_FACTS} note="Plain HTML, CSS and JavaScript, with no build step." />
            </CompactCard>
          </div>
        </div>
      </div>
    </section>
  );
}
