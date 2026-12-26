import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { GOLD_POINTS } from '../data/mlProjects';

const WIDTH = 1000;
const HEIGHT = 400;
const LAST_DAY = 3800;
const PRICE_MIN = 60;
const PRICE_MAX = 184;
const PRICE_TICKS = [60, 100, 140, 180];
const DAY_ZERO = Date.UTC(2008, 0, 1);
const YEAR_TICKS = [2008, 2010, 2012, 2014, 2016, 2018].map((year) => ({
  year,
  day: (Date.UTC(year, 0, 1) - DAY_ZERO) / 86_400_000,
}));

const xOf = (day: number) => (day / LAST_DAY) * WIDTH;
const yOf = (price: number) => ((PRICE_MAX - price) / (PRICE_MAX - PRICE_MIN)) * HEIGHT;
const percent = (value: number, total: number) => `${(value / total) * 100}%`;

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function nearestIndex(day: number): number {
  let best = 0;
  GOLD_POINTS.forEach((point, index) => {
    if (Math.abs(point.day - day) < Math.abs(GOLD_POINTS[best].day - day)) {
      best = index;
    }
  });
  return best;
}

const KEY_STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
  PageDown: -20,
  PageUp: 20,
  Home: -GOLD_POINTS.length,
  End: GOLD_POINTS.length,
};

/** Real price as a line, the model's predictions as dots, over the days it was tested on */
export function GoldChart() {
  const [index, setIndex] = useState<number | null>(null);

  const { line, dots } = useMemo(
    () => ({
      line: GOLD_POINTS.map((p, i) => `${i ? 'L' : 'M'}${xOf(p.day).toFixed(1)} ${yOf(p.actual).toFixed(1)}`).join(''),
      // Zero-length strokes with round caps: 458 dots in one path, and they stay round when the chart stretches
      dots: GOLD_POINTS.map((p) => `M${xOf(p.day).toFixed(1)} ${yOf(p.predicted).toFixed(1)}h0`).join(''),
    }),
    [],
  );

  const point = index === null ? null : GOLD_POINTS[index];
  const dateLabel = point ? dateFormat.format(DAY_ZERO + point.day * 86_400_000) : null;

  const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setIndex(nearestIndex(((event.clientX - box.left) / box.width) * LAST_DAY));
  };

  const handleKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = KEY_STEPS[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    setIndex((prev) => Math.min(GOLD_POINTS.length - 1, Math.max(0, (prev ?? 0) + (prev === null ? 0 : step))));
  };

  return (
    <div>
      {/* The legend doubles as the readout for the day under the pointer */}
      <div className="flex min-h-[2.25rem] flex-wrap items-center gap-x-4 gap-y-0.5 text-xs leading-4 text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-[var(--accent-ink)]" />
          Actual
          {point && <b className="font-semibold tabular-nums text-[var(--text-primary)]">${point.actual.toFixed(1)}</b>}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--chart-gold)]" />
          Predicted
          {point && <b className="font-semibold tabular-nums text-[var(--text-primary)]">${point.predicted.toFixed(1)}</b>}
        </span>
        <span className="ml-auto tabular-nums text-[var(--text-muted)]">{dateLabel ?? 'GLD price, US$'}</span>
      </div>

      <div className="relative ml-8 mt-1 h-[210px] sm:h-[236px]">
        {PRICE_TICKS.map((price) => (
          <div
            key={price}
            aria-hidden="true"
            className="absolute inset-x-0 h-px bg-[var(--border-subtle)]"
            style={{ top: percent(yOf(price), HEIGHT) }}
          >
            <span className="absolute right-full -translate-y-1/2 pr-2 text-[11px] tabular-nums text-[var(--text-muted)]">
              {price}
            </span>
          </div>
        ))}

        <div
          role="slider"
          tabIndex={0}
          aria-label="Test days, actual price against predicted price"
          aria-valuemin={1}
          aria-valuemax={GOLD_POINTS.length}
          aria-valuenow={(index ?? 0) + 1}
          aria-valuetext={
            point
              ? `${dateLabel}: actual ${point.actual.toFixed(1)}, predicted ${point.predicted.toFixed(1)} dollars`
              : 'Use the arrow keys to read each day'
          }
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          onPointerLeave={() => setIndex(null)}
          onBlur={() => setIndex(null)}
          onKeyDown={handleKey}
          className="absolute inset-0 cursor-crosshair touch-pan-y"
        >
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-full w-full overflow-visible"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={line} stroke="var(--accent-ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={dots} stroke="var(--chart-gold)" strokeWidth="3.2" vectorEffect="non-scaling-stroke" />
          </svg>

          {point && (
            <span aria-hidden="true" className="pointer-events-none">
              <span
                className="absolute inset-y-0 w-px bg-[var(--text-muted)]"
                style={{ left: percent(point.day, LAST_DAY) }}
              />
              {[
                { price: point.actual, colour: 'var(--accent-ink)' },
                { price: point.predicted, colour: 'var(--chart-gold)' },
              ].map((marker) => (
                <span
                  key={marker.colour}
                  className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--bg-canvas)]"
                  style={{
                    left: percent(point.day, LAST_DAY),
                    top: percent(yOf(marker.price), HEIGHT),
                    backgroundColor: marker.colour,
                  }}
                />
              ))}
            </span>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="relative ml-8 mt-1.5 h-4 text-[11px] tabular-nums text-[var(--text-muted)]">
        {YEAR_TICKS.map(({ year, day }) => (
          <span key={year} className="absolute -translate-x-1/2" style={{ left: percent(day, LAST_DAY) }}>
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
