import { Fragment, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AQI_BANDS,
  AQI_STACK,
  GOLD_PIPELINE_STAGES,
  GOLD_STACK,
  POLLUTANTS,
  type GoldPipelineStage,
  type PollutantDetail,
} from '../data/mlProjects';
import { SectionHeader } from './SectionHeader';

function MlCardCrosshairs() {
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

export function MlLab() {
  const prefersReducedMotion = useReducedMotion();
  const [stageId, setStageId] = useState<GoldPipelineStage['id']>('tuning');
  const [pollutantId, setPollutantId] = useState<PollutantDetail['id']>('pm25');

  const activeStage =
    GOLD_PIPELINE_STAGES.find((stage) => stage.id === stageId) ?? GOLD_PIPELINE_STAGES[0];
  const activePollutant =
    POLLUTANTS.find((item) => item.id === pollutantId) ?? POLLUTANTS[0];

  return (
    <section
      id="ml-lab"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-2 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="02"
        title="ML LAB"
        tamilTitle="ஆய்வகம்"
        note="Data preprocessing, feature engineering & supervised modeling."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: Gold Price Prediction */}
        <article
          className="relative flex min-w-0 flex-col justify-between rounded-xl border p-4 transition-colors duration-200 sm:p-6 lg:p-7"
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
          <MlCardCrosshairs />

          <div>
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{ color: 'var(--text-muted)' }}
              >
                MICROSOFT · EDUNET · AICTE
              </span>

              <span
                className="rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--gold-wash)',
                  color: 'var(--accent-gold)',
                }}
              >
                REPORTED R² · 0.98
              </span>
            </div>

            {/* Title & 2-Line Summary */}
            <h3
              className="mt-4 font-display text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Gold Price Prediction
            </h3>
            <p
              className="mt-2.5 text-sm leading-[1.65]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Regression pipeline trained on historical market data (100+ records) using EDA,
              feature engineering, Random Forest regression, and hyperparameter tuning.
            </p>

            {/* Interactive Pipeline Inspector */}
            <div className="mt-5">
              <div className="no-scrollbar mb-2.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {GOLD_PIPELINE_STAGES.map((stage, idx) => {
                  const active = stage.id === stageId;
                  return (
                    <Fragment key={stage.id}>
                      <button
                        type="button"
                        onClick={() => setStageId(stage.id)}
                        className="shrink-0 whitespace-nowrap rounded-sm border px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.06em] transition-colors duration-150 cursor-pointer sm:px-2 sm:py-1"
                        style={{
                          borderColor: active
                            ? 'var(--border-strong)'
                            : 'var(--border-subtle)',
                          backgroundColor: active ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                          color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                        }}
                      >
                        {stage.pill}
                      </button>
                      {idx < GOLD_PIPELINE_STAGES.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3 w-3 shrink-0"
                          style={{ color: 'var(--text-muted)' }}
                        />
                      )}
                    </Fragment>
                  );
                })}
              </div>

              {/* Inner Readout Box */}
              <div
                className="rounded-lg border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_132px]"
                  >
                    <div>
                      <div
                        className="font-mono text-[10px] uppercase tracking-[0.1em]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {activeStage.label}
                      </div>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {activeStage.note}
                      </p>
                    </div>

                    {/* Minimalist SVG Curve Comparison */}
                    <div className="flex flex-col items-start sm:items-end">
                      <svg
                        viewBox="0 0 120 52"
                        className="h-14 w-32 rounded-sm border p-1"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-surface)',
                        }}
                        aria-label="Illustrative regression curve comparison"
                      >
                        <line
                          x1="4"
                          y1="26"
                          x2="116"
                          y2="26"
                          stroke="var(--border-subtle)"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                        <polyline
                          fill="none"
                          stroke="var(--accent-ink)"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity="0.72"
                          points={activeStage.baselinePoints}
                        />
                        <polyline
                          fill="none"
                          stroke="var(--accent-gold)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={activeStage.predictedPoints}
                        />
                      </svg>
                      <span
                        className="mt-1 font-mono text-[9px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Illustrative pipeline view
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {GOLD_STACK.map((tech) => (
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

          {/* Footer Link */}
          <div
            className="mt-6 border-t pt-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <a
              href="https://github.com/agilesh304/Gold-Price-Prediction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.04em] transition-colors duration-150"
              style={{ color: 'var(--text-primary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              <span>View Repository on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            </a>
          </div>
        </article>

        {/* Card 2: Air Quality Index (AQI) Prediction */}
        <article
          className="relative flex min-w-0 flex-col justify-between rounded-xl border p-4 transition-colors duration-200 sm:p-6 lg:p-7"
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
          <MlCardCrosshairs />

          <div>
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{ color: 'var(--text-muted)' }}
              >
                SHELL INDIA · EDUNET · AICTE
              </span>

              <span
                className="rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--ink-wash)',
                  color: 'var(--accent-ink)',
                }}
              >
                SUSTAINABILITY ML
              </span>
            </div>

            {/* Title & 2-Line Summary */}
            <h3
              className="mt-4 font-display text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Air Quality Index (AQI) Prediction
            </h3>
            <p
              className="mt-2.5 text-sm leading-[1.65]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Environmental modeling workflow analyzing pollutant datasets (PM2.5, PM10, NO₂) to
              uncover air-quality trends and support predictive sustainability insights.
            </p>

            {/* Interactive Pollutant Reference Explorer */}
            <div className="mt-5">
              <div
                role="tablist"
                aria-label="Inspect pollutant features"
                className="mb-2.5 inline-flex items-center gap-1 rounded-sm border p-1"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {POLLUTANTS.map((pollutant) => {
                  const active = pollutant.id === pollutantId;
                  return (
                    <button
                      key={pollutant.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPollutantId(pollutant.id)}
                      className="relative rounded-sm px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer"
                      style={{
                        color: active ? '#0B0D13' : 'var(--text-secondary)',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'aqi-pollutant-pill'}
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-sm"
                          style={{ backgroundColor: 'var(--accent-gold)' }}
                        />
                      )}
                      <span className="relative z-10">{pollutant.symbol}</span>
                    </button>
                  );
                })}
              </div>

              {/* Inner Readout Box */}
              <div
                className="rounded-lg border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePollutant.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.1em]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {activePollutant.fullName}
                      </span>
                      <span
                        className="font-mono text-[10px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {activePollutant.particleSpec}
                      </span>
                    </div>

                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <span style={{ color: 'var(--text-muted)' }}>Primary source: </span>
                      {activePollutant.primarySource}.
                    </p>

                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span style={{ color: 'var(--text-muted)' }}>Pipeline role: </span>
                      {activePollutant.pipelineRole}
                    </p>

                    {/* 5-Segment Minimal AQI Reference Band */}
                    <div className="mt-3">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.08em]">
                        <span style={{ color: 'var(--text-muted)' }}>
                          Model feature breakdown
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>5-BAND AQI SCALE</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {AQI_BANDS.map((band, idx) => {
                          const highlighted = idx === activePollutant.emphasisSegment;
                          return (
                            <div key={band} className="flex flex-col gap-1">
                              <div
                                className="h-1.5 rounded-full transition-colors duration-200"
                                style={{
                                  backgroundColor: highlighted
                                    ? 'var(--accent-gold)'
                                    : idx < activePollutant.emphasisSegment
                                      ? 'var(--accent-ink)'
                                      : 'var(--bg-surface-hover)',
                                  opacity: highlighted ? 1 : idx < activePollutant.emphasisSegment ? 0.55 : 1,
                                }}
                              />
                              <span
                                className="truncate text-center font-mono text-[9px]"
                                style={{
                                  color: highlighted
                                    ? 'var(--accent-gold)'
                                    : 'var(--text-muted)',
                                }}
                              >
                                {band}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {AQI_STACK.map((tech) => (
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

          {/* Footer Link */}
          <div
            className="mt-6 border-t pt-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <a
              href="https://github.com/agilesh304/AICTE-AQI-Model-Project-Assignment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.04em] transition-colors duration-150"
              style={{ color: 'var(--text-primary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              <span>View Repository on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
