import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AQI_STACK, GOLD_RESULT, GOLD_STACK } from '../data/mlProjects';
import { AqiChart } from './AqiChart';
import { CornerCrosshairs } from './CornerCrosshairs';
import { GoldChart } from './GoldChart';
import { SectionHeader } from './SectionHeader';

interface MlCardProps {
  programme: string;
  score: string;
  title: string;
  summary: string;
  chart: ReactNode;
  note: string;
  stack: string[];
  repo: string;
}

function MlCard({ programme, score, title, summary, chart, note, stack, repo }: MlCardProps) {
  return (
    <article className="relative flex min-w-0 flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6 lg:p-7">
      <CornerCrosshairs />
      <p className="text-[13px] text-[var(--text-secondary)]">{programme}</p>
      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h3>
        <span className="font-display text-lg font-semibold tracking-tight text-[var(--accent-gold)]">
          {score}
        </span>
      </div>
      <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)]">{summary}</p>

      <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:p-4">
        {chart}
      </div>
      <p className="mb-5 mt-3 text-[13px] leading-relaxed text-[var(--text-muted)]">{note}</p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <span
            key={tech}
            className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-gold)]"
        >
          <span>Open the notebook</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
        </a>
      </div>
    </article>
  );
}

export function MlLab() {
  return (
    <section
      id="ml-lab"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-2 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="02"
        title="ML LAB"
        tamilTitle="ஆய்வகம்"
        note="Two internship projects. The charts plot each notebook’s own results."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MlCard
          programme="Microsoft, with Edunet Foundation and AICTE"
          title="Gold Price Prediction"
          score={`R² ${GOLD_RESULT.r2}`}
          summary="A random forest of 100 trees estimates the price of GLD, a gold fund, from the S&P 500, oil, silver and the euro–dollar rate."
          chart={<GoldChart />}
          note={`Trained on ${GOLD_RESULT.trainRows} trading days, tested on ${GOLD_RESULT.testRows} others. The average miss was ${GOLD_RESULT.meanMiss}. Test days were picked at random from the same years, so this shows fit, not a forecast.`}
          stack={GOLD_STACK}
          repo="https://github.com/agilesh304/Gold-Price-Prediction"
        />
        <MlCard
          programme="Shell India, with Edunet Foundation and AICTE"
          title="Air Quality Prediction"
          score="R² 0.85"
          summary="Four models estimate the Air Quality Index from 12 pollutants. The random forest came out ahead, and PM2.5 tracks AQI most closely."
          chart={<AqiChart />}
          note="24,850 daily readings from 26 Indian cities, 2015 to 2020, with a fifth held back for testing. Gaps were filled with averages and outliers were capped first."
          stack={AQI_STACK}
          repo="https://github.com/agilesh304/AICTE-AQI-Model-Project-Assignment"
        />
      </div>
    </section>
  );
}
