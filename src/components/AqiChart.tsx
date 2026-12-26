import { useState } from 'react';
import { AQI_CORRELATIONS, AQI_MODELS, type BarDatum } from '../data/mlProjects';

type View = 'models' | 'pollutants';

const VIEWS: { id: View; label: string; caption: string }[] = [
  { id: 'models', label: 'Models', caption: 'Test R², out of 1' },
  { id: 'pollutants', label: 'Pollutants', caption: 'AQI correlation' },
];

function Bars({ data, thick }: { data: BarDatum[]; thick: boolean }) {
  return (
    <dl className="flex h-[236px] flex-col justify-around sm:h-[262px]">
      {data.map((bar) => (
        <div key={bar.label} className="flex items-center gap-3">
          <dt
            className={`shrink-0 text-xs leading-none text-[var(--text-secondary)] ${thick ? 'w-[6.75rem]' : 'w-14'}`}
          >
            {bar.label}
          </dt>
          <dd className="flex min-w-0 flex-1 items-center gap-2 text-xs font-medium leading-none tabular-nums text-[var(--text-primary)]">
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`shrink-0 rounded-r-[4px] ${thick ? 'h-5' : 'h-2.5'}`}
                  style={{
                    // Leaves room for the value at the end of a full-length bar
                    width: `calc((100% - 2.75rem) * ${Math.max(bar.value, 0.005)})`,
                    backgroundColor: bar.lead ? 'var(--chart-gold)' : 'var(--accent-ink)',
                  }}
                />
                {bar.value.toFixed(2).replace('-', '−')}
              </span>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AqiChart() {
  const [view, setView] = useState<View>('models');
  const active = VIEWS.find((option) => option.id === view) ?? VIEWS[0];

  return (
    <div>
      <div className="flex min-h-[2.25rem] flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div role="group" aria-label="Choose a chart" className="flex gap-1">
          {VIEWS.map((option) => {
            const isActive = option.id === view;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setView(option.id)}
                className={`h-8 rounded-sm px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--gold-fill)] text-[#0B0D13]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-[var(--text-muted)]">{active.caption}</span>
      </div>
      <Bars data={view === 'models' ? AQI_MODELS : AQI_CORRELATIONS} thick={view === 'models'} />
    </div>
  );
}
