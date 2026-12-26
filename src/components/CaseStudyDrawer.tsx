import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck, X } from 'lucide-react';
import type { CaseStudyContent } from '../data/projects';
import { useDialogFocus } from '../hooks/useDialogFocus';
import type { ThemeMode } from '../types/theme';
import { CampusMapWidget } from './CampusMapWidget';
import { MvitLeaderboardWidget } from './MvitLeaderboardWidget';
import { NfcFlowWidget } from './NfcFlowWidget';

interface CaseStudyDrawerProps {
  study: CaseStudyContent | null;
  theme: ThemeMode;
  onClose: () => void;
}

type DrawerTab = 'all' | 'overview' | 'architecture' | 'evolution';

const TABS: { id: DrawerTab; label: string }[] = [
  { id: 'all', label: 'All Sections' },
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'evolution', label: 'Evolution & Trade-offs' },
];

export function CaseStudyDrawer({ study, theme, onClose }: CaseStudyDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DrawerTab>('all');
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogFocus(study !== null, dialogRef);

  useEffect(() => {
    setActiveTab('all');
  }, [study?.id]);

  useEffect(() => {
    if (!study) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  const showSection = (section: Exclude<DrawerTab, 'all'>) =>
    activeTab === 'all' || activeTab === section;

  return (
    <AnimatePresence>
      {study && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 flex justify-end outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close case study drawer"
            onClick={onClose}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 backdrop-blur-sm cursor-pointer"
            style={{ backgroundColor: 'var(--drawer-backdrop)' }}
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  {study.eyebrow}
                </div>
                <h3
                  id="case-study-drawer-title"
                  className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {study.title}
                </h3>
                <p
                  className="mt-0.5 text-xs sm:text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {study.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors duration-150 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Structured Section Filter Tabs */}
            <div
              className="flex flex-wrap gap-1.5 border-b px-5 py-2.5 sm:px-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTab(tab.id)}
                    className="rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer"
                    style={{
                      borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
                      backgroundColor: active ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                      color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
              {/* 1. Overview & Role */}
              {showSection('overview') && (
                <section aria-label="Overview and Role" className="space-y-4">
                  <div
                    className="grid grid-cols-1 gap-3 rounded-lg border p-3.5 sm:grid-cols-2"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div
                        className="font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {study.roleLabel ?? 'ROLE'}
                      </div>
                      <div
                        className="mt-1 text-xs font-medium sm:text-[13px]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {study.role}
                      </div>
                    </div>
                    <div>
                      <div
                        className="font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        STATUS / TIMELINE
                      </div>
                      <div
                        className="mt-1 text-xs font-medium sm:text-[13px]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {study.timeline}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4
                      className="font-mono text-[11px] font-medium tracking-[0.06em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      01 · Overview &amp; Problem
                    </h4>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {study.overview}
                    </p>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {study.problemStatement}
                    </p>
                  </div>
                </section>
              )}

              {study.id === 'mvit-world' && showSection('overview') && (
                <section aria-label="Interactive campus map">
                  <CampusMapWidget theme={theme} />
                </section>
              )}

              {study.id === 'mvit-code' && showSection('overview') && (
                <section aria-label="Sample leaderboard">
                  <MvitLeaderboardWidget />
                </section>
              )}

              {study.id === 'nfc-menu' && showSection('overview') && (
                <section aria-label="Interactive ordering flow">
                  <NfcFlowWidget />
                </section>
              )}

              {/* 2. System Architecture Diagram */}
              {showSection('architecture') && (
                <section aria-label="System Architecture" className="space-y-3">
                  <div>
                    <h4
                      className="font-mono text-[11px] font-medium tracking-[0.06em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      02 · System Architecture
                    </h4>
                    <p
                      className="mt-2 text-xs leading-relaxed sm:text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {study.architectureSummary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {study.architectureNodes.map((node, idx) => (
                      <div key={node.step}>
                        <div
                          className="rounded-lg border p-3.5"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-[10px] uppercase tracking-[0.12em]"
                              style={{ color: 'var(--accent-gold)' }}
                            >
                              {node.step}
                            </span>
                            <span
                              className="font-display text-sm font-semibold"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {node.title}
                            </span>
                          </div>
                          <p
                            className="mt-1.5 text-xs leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {node.detail}
                          </p>
                        </div>

                        {idx < study.architectureNodes.length - 1 && (
                          <div className="flex justify-center py-1">
                            <ArrowDown
                              className="h-3.5 w-3.5"
                              style={{ color: 'var(--accent-gold)' }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 3. Evolution & Trade-offs */}
              {showSection('evolution') && (
                <section aria-label="Evolution and Trade-offs" className="space-y-3">
                  <h4
                    className="font-mono text-[11px] font-medium tracking-[0.06em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    03 · {study.evolutionTitle}
                  </h4>

                  <ul className="space-y-2.5">
                    {study.evolutionPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-relaxed sm:text-[13px]"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <ArrowRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--accent-gold)' }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="rounded-lg border p-3.5"
                    style={{
                      backgroundColor: 'var(--gold-wash)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <div
                      className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>VERIFIED SCOPE BOUNDARY</span>
                    </div>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {study.honestScope}
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* Footer Links */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.07em] transition-colors duration-150"
                    style={
                      link.primary
                        ? {
                            backgroundColor: 'var(--cta-primary-bg)',
                            borderColor: 'var(--cta-primary-bg)',
                            color: 'var(--cta-primary-text)',
                          }
                        : {
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] uppercase tracking-[0.08em] cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                ESC TO CLOSE
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
