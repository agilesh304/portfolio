import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MVIT_CODE_SHOT, NEET_SHOT, NFC_SHOT, UPI_SHOT, type Shot } from '../data/previews';
import { LIVE_URLS } from '../data/profile';
import {
  MVIT_FACTS,
  MVIT_FEATURES,
  MVIT_STACK,
  NEET_STACK,
  NFC_STACK,
  UPI_STACK,
  WORLD_FEATURES,
  WORLD_STACK,
  type CaseStudyId,
} from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { WorldStage } from './WorldStage';

interface ShippedWorkProps {
  onOpenCaseStudy: (id: CaseStudyId) => void;
}

const CARD_CLASS =
  'relative min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-strong)]';

function StackPills({ items, note }: { items: string[]; note?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {items.map((tech) => (
        <span
          key={tech}
          className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
        >
          {tech}
        </span>
      ))}
      {note && <span className="text-xs text-[var(--text-muted)]">{note}</span>}
    </div>
  );
}

function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[var(--cta-primary-bg)] px-3.5 text-sm font-medium text-[var(--cta-primary-text)] transition-colors duration-150 hover:bg-[var(--cta-primary-hover)] hover:text-[#0B0D13] sm:px-4"
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

const SECONDARY_CLASS =
  'inline-flex h-10 items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] cursor-pointer';

function SourceLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={SECONDARY_CLASS}>
      <span>Source</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
    </a>
  );
}

function CaseStudyButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={SECONDARY_CLASS}>
      <span>{children}</span>
      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
    </button>
  );
}

function StatusLine({ live, status, role }: { live?: boolean; status: string; role?: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] leading-snug text-[var(--text-secondary)]">
      <span
        className={`inline-flex items-center gap-1.5 font-medium ${live ? 'text-[var(--accent-gold)]' : 'text-[var(--text-primary)]'}`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-[var(--gold-fill)]' : 'border border-[var(--text-muted)]'}`}
        />
        {status}
      </span>
      {role && <span>{role}</span>}
    </p>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((feature) => (
        <li
          key={feature}
          className="flex items-start gap-2.5 text-[13px] leading-snug text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="mt-[6px] inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-fill)]"
          />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function ShotImage({ shot }: { shot: Shot }) {
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      decoding="async"
      className="media-shot h-full w-full object-cover object-top sm:max-lg:object-left-top transition-transform duration-500 motion-safe:group-hover/shot:scale-[1.02]"
    />
  );
}

/** A thumbnail that does the same thing as the card's main button */
function ShotFrame({
  shot,
  className,
  ...target
}: { shot: Shot; className: string } & ({ href: string } | { onClick: () => void })) {
  const frame = `group/shot block overflow-hidden border-[var(--border-subtle)] focus-visible:outline-offset-[-3px] ${className}`;
  return 'href' in target ? (
    <a href={target.href} target="_blank" rel="noopener noreferrer" className={frame}>
      <ShotImage shot={shot} />
    </a>
  ) : (
    <button type="button" onClick={target.onClick} className={`${frame} cursor-pointer`}>
      <ShotImage shot={shot} />
    </button>
  );
}

interface CompactCardProps {
  preview: ReactNode;
  live?: boolean;
  status: string;
  title: string;
  summary: string;
  note: string;
  stack: string[];
  actions: ReactNode;
}

function CompactCard({ preview, live, status, title, summary, note, stack, actions }: CompactCardProps) {
  return (
    <article className={`${CARD_CLASS} grid w-[86%] shrink-0 snap-start grid-rows-[auto_1fr] sm:w-auto sm:grid-cols-[2fr_3fr] sm:grid-rows-1 lg:grid-cols-1 lg:grid-rows-[auto_1fr]`}>
      {preview}
      <div className="flex min-w-0 flex-col p-5">
        <StatusLine live={live} status={status} />
        <h4 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h4>
        <p className="mt-2 text-sm leading-[1.6] text-[var(--text-secondary)]">{summary}</p>
        <p className="mb-4 mt-2 text-[13px] leading-relaxed text-[var(--text-muted)]">{note}</p>
        <StackPills items={stack} />
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">{actions}</div>
      </div>
    </article>
  );
}

const COMPACT_SHOT = 'aspect-[16/10] w-full border-b sm:aspect-auto sm:h-full sm:border-b-0 sm:border-r lg:aspect-[16/10] lg:h-auto lg:border-b lg:border-r-0';

export function ShippedWork({ onOpenCaseStudy }: ShippedWorkProps) {
  return (
    <section
      id="work"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 pt-4 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="01"
        title="SHIPPED WORK"
        tamilTitle="படைப்புகள்"
        note="Every preview here is a capture of the app itself."
      />

      <div className="space-y-6 sm:space-y-10">
        <article className={CARD_CLASS}>
          <WorldStage />
          <div className="grid gap-6 border-t border-[var(--border-subtle)] p-5 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
            <div className="min-w-0 lg:col-span-7">
              <StatusLine live status="Live" role="Creator & Product Lead, with a peer dev team" />
              <h3 className="mt-2.5 font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
                MVIT World
              </h3>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                Our college campus in 3D, open in a browser tab. Walk the grounds with other
                students, stop at the canteen, and challenge someone to a match. Built to run on
                phones and low-end laptops.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-2.5">
                <PrimaryLink href={LIVE_URLS.mvitWorld}>Enter World</PrimaryLink>
                <CaseStudyButton onClick={() => onOpenCaseStudy('mvit-world')}>
                  Case Study &amp; Map
                </CaseStudyButton>
                <SourceLink href="https://github.com/agilesh304/mvit-world" />
              </div>
            </div>
            <div className="min-w-0 space-y-5 lg:col-span-5 lg:pt-1">
              <FeatureList items={WORLD_FEATURES} />
              <StackPills items={WORLD_STACK} />
            </div>
          </div>
        </article>

        <article
          className={`${CARD_CLASS} grid lg:grid-cols-12 lg:grid-rows-[auto_1fr]`}
        >
          <ShotFrame
            shot={MVIT_CODE_SHOT}
            href={LIVE_URLS.mvitCode}
            className="aspect-[16/10] border-b lg:col-span-7 lg:border-r"
          />

          <div className="flex min-w-0 flex-col p-5 sm:p-6 lg:col-span-5 lg:row-span-2 lg:p-8">
            <StatusLine live status="Live" role="Project Lead, ByteBreakers" />
            <h3 className="mt-2.5 font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              MVIT CODE
            </h3>
            <p className="mb-5 mt-3 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
              One place to see how the whole campus is doing in competitive programming. Students
              link their coding profiles, and every problem they solve builds their robot and moves
              their department up.
            </p>
            <FeatureList items={MVIT_FEATURES} />
            <div className="mt-5">
              <StackPills items={MVIT_STACK} note="moved from Firebase" />
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 sm:gap-2.5">
              <PrimaryLink href={LIVE_URLS.mvitCode}>Visit Live App</PrimaryLink>
              <CaseStudyButton onClick={() => onOpenCaseStudy('mvit-code')}>Case Study</CaseStudyButton>
            </div>
          </div>

          <div className="flex flex-col justify-center border-t border-[var(--border-subtle)] px-5 py-4 sm:px-6 lg:col-span-7 lg:border-r lg:border-t-0 lg:px-8">
            <dl className="grid grid-cols-3 gap-3">
              {MVIT_FACTS.items.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-xs leading-snug text-[var(--text-secondary)] sm:text-[13px]">
                    {fact.label}
                  </dt>
                  <dd className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-[1.65rem]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              From the public ranks page, {MVIT_FACTS.asOf}
            </p>
          </div>
        </article>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            More work
          </h3>
          {/* Phones swipe through these, like the sketchbook */}
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            <CompactCard
              preview={<ShotFrame shot={NEET_SHOT} href={LIVE_URLS.neetPace} className={COMPACT_SHOT} />}
              live
              status="Live"
              title="NEET Pace"
              summary="A study tracker for NEET 2027 that forgives a missed day. It works offline, needs no account, and keeps everything on the student’s own device."
              note="72 chapters in 227 small chunks. Each one comes back after 1, 3, 7 and 21 days."
              stack={NEET_STACK}
              actions={
                <>
                  <PrimaryLink href={LIVE_URLS.neetPace}>Open NEET Pace</PrimaryLink>
                  <SourceLink href="https://github.com/agilesh304/neet-pace" />
                </>
              }
            />
            <CompactCard
              preview={
                <ShotFrame
                  shot={UPI_SHOT}
                  onClick={() => onOpenCaseStudy('upi-intelligence')}
                  className={COMPACT_SHOT}
                />
              }
              status="Prototype, 2026"
              title="UPI Intelligence"
              summary="Reads a bank SMS, finds who was paid, and files the expense. It checks past payments first, then the merchant code, then keywords, and asks when it isn’t sure."
              note="Built for the Unisys Innovation Program. The demo runs on sample messages."
              stack={UPI_STACK}
              actions={
                <CaseStudyButton onClick={() => onOpenCaseStudy('upi-intelligence')}>
                  Case Study
                </CaseStudyButton>
              }
            />
            <CompactCard
              preview={
                <ShotFrame
                  shot={NFC_SHOT}
                  onClick={() => onOpenCaseStudy('nfc-menu')}
                  className={COMPACT_SHOT}
                />
              }
              status="Prototype, 2025"
              title="NFC Restaurant Menu"
              summary="Tap a table tag, order from the browser, and the ticket shows up in the kitchen. No app to install. I led the team."
              note="In prototype testing we estimated ~30% faster orders and ~80% fewer kitchen mix-ups. Sample orders shown."
              stack={NFC_STACK}
              actions={
                <>
                  <CaseStudyButton onClick={() => onOpenCaseStudy('nfc-menu')}>
                    Try the Flow
                  </CaseStudyButton>
                  <SourceLink href="https://github.com/agilesh304/NFC-Restaurant-menu" />
                </>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
