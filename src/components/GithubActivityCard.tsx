import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES } from '../data/journey';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

interface GithubUserResponse {
  public_repos?: number;
}

type FetchState =
  | { status: 'loading' }
  | { status: 'ready'; total: number; days: ContributionDay[]; publicRepos: number | null }
  | { status: 'fallback'; publicRepos: number | null };

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildWeekColumns(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) {
    return [];
  }

  const weeks: (ContributionDay | null)[][] = [];
  const firstDay = new Date(`${days[0].date}T00:00:00`);
  const leadingEmpty = Number.isNaN(firstDay.getTime()) ? 0 : firstDay.getDay();

  let currentWeek: (ContributionDay | null)[] = Array(leadingEmpty).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks.slice(-53);
}

export function GithubActivityCard() {
  const [state, setState] = useState<FetchState>({ status: 'loading' });
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFootprint() {
      const [contribResult, userResult] = await Promise.allSettled([
        fetch('https://github-contributions-api.jogruber.de/v4/agilesh304?y=last', {
          signal: controller.signal,
        }).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return (await res.json()) as ContributionResponse;
        }),
        fetch('https://api.github.com/users/agilesh304', {
          signal: controller.signal,
        }).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return (await res.json()) as GithubUserResponse;
        }),
      ]);

      if (controller.signal.aborted) {
        return;
      }

      const publicRepos =
        userResult.status === 'fulfilled' && typeof userResult.value.public_repos === 'number'
          ? userResult.value.public_repos
          : null;

      if (
        contribResult.status === 'fulfilled' &&
        Array.isArray(contribResult.value.contributions) &&
        contribResult.value.contributions.length > 0
      ) {
        const contributions = contribResult.value.contributions;
        const total =
          typeof contribResult.value.total?.lastYear === 'number'
            ? contribResult.value.total.lastYear
            : contributions.reduce((sum, item) => sum + (item.count || 0), 0);

        if (total >= 35) {
          setState({
            status: 'ready',
            total,
            days: contributions,
            publicRepos,
          });
          return;
        }
      }

      setState({
        status: 'fallback',
        publicRepos,
      });
    }

    loadFootprint();
    return () => controller.abort();
  }, []);

  const weeks = useMemo(
    () => (state.status === 'ready' ? buildWeekColumns(state.days) : []),
    [state],
  );

  const monthMarkers = useMemo(() => {
    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, weekIndex) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) {
        return;
      }
      const month = Number(firstValid.date.slice(5, 7)) - 1;
      if (!Number.isNaN(month) && month !== lastMonth && month >= 0 && month <= 11) {
        if (labels.length === 0 || weekIndex - labels[labels.length - 1].weekIndex >= 3) {
          labels.push({ weekIndex, label: MONTH_NAMES[month] });
        }
        lastMonth = month;
      }
    });

    return labels;
  }, [weeks]);

  const publicReposCount = state.status !== 'loading' ? state.publicRepos : null;

  const footprintCards = [
    {
      name: 'GitHub',
      handle: '@agilesh304',
      detail:
        publicReposCount !== null
          ? `${publicReposCount} Public Repos · ML & Web`
          : 'Public Repos & ML Pipelines',
      href: 'https://github.com/agilesh304',
    },
    {
      name: 'LinkedIn',
      handle: 'agilesh-s',
      detail: 'Connect & Experience',
      href: 'https://www.linkedin.com/in/agilesh-s-252b5a290',
    },
    {
      name: 'LeetCode',
      handle: '@agilesh304',
      detail: 'DSA & Problem Solving',
      href: 'https://leetcode.com/u/agilesh304/',
    },
    {
      name: 'CodeChef',
      handle: '@agilesh304',
      detail: 'Competitive Coding',
      href: 'https://www.codechef.com/users/agilesh304',
    },
    {
      name: 'HackerRank',
      handle: '@agilesh304',
      detail: 'Python (Basic) Certified',
      href: 'https://www.hackerrank.com/profile/agilesh304',
    },
  ];

  return (
    <div
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Header Row */}
      <div
        className="flex flex-col gap-3 border-b pb-4 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
              style={{ color: 'var(--text-primary)' }}
            >
              CODING FOOTPRINT //{' '}
              <span style={{ color: 'var(--accent-gold)' }}>@agilesh304</span>
            </span>

            {state.status === 'ready' && (
              <span
                className="rounded-sm border px-2 py-0.5 font-mono text-[10px] tabular-nums"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-secondary)',
                }}
              >
                {state.total} contributions in the last year
              </span>
            )}
          </div>

          <p
            className="mt-1 font-mono text-[10px] tracking-[0.04em]"
            style={{ color: 'var(--text-muted)' }}
          >
            {state.status === 'ready' && hoveredDay
              ? `${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'} on ${hoveredDay.date}`
              : 'Verified coding & developer profiles'}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:items-end">
          <span
            className="font-mono text-[10px] tracking-[0.04em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Active across public repos &amp; private campus builds
          </span>

          {state.status === 'ready' && (
            <div className="flex flex-wrap items-center gap-2">
              {CODING_PROFILES.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-7 items-center gap-1 rounded-sm border px-2.5 font-mono text-[10px] font-medium transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                    e.currentTarget.style.color = 'var(--accent-gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight className="h-3 w-3" style={{ color: 'var(--accent-gold)' }} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Adaptive Body */}
      <div className="mt-4">
        {state.status === 'loading' && (
          <div
            className="flex h-28 items-center justify-center rounded-lg border font-mono text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            Loading coding footprint for @agilesh304…
          </div>
        )}

        {state.status === 'ready' && (
          <div>
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[680px] w-full">
                {/* Month Markers */}
                <div
                  className="mb-1.5 grid gap-[3px] font-mono text-[9px]"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                    color: 'var(--text-muted)',
                  }}
                >
                  {weeks.map((_, wIdx) => {
                    const marker = monthMarkers.find((m) => m.weekIndex === wIdx);
                    return (
                      <span key={wIdx} className="overflow-visible whitespace-nowrap">
                        {marker ? marker.label : ''}
                      </span>
                    );
                  })}
                </div>

                {/* 52-Week Stretched Grid */}
                <div
                  className="grid gap-[3px]"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                  }}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return <span key={`empty-${wIdx}-${dIdx}`} className="aspect-square w-full" />;
                        }
                        return (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            title={`${day.count} contributions on ${day.date}`}
                            className="aspect-square w-full rounded-[2px] border border-transparent transition-transform duration-100 hover:scale-125"
                            style={{
                              backgroundColor: `var(--heatmap-${day.level})`,
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Legend */}
            <div
              className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>
                {hoveredDay
                  ? `${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'} on ${hoveredDay.date}`
                  : 'Hover any cell to inspect daily count'}
              </span>

              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className="inline-block h-[10px] w-[10px] rounded-[2px]"
                    style={{ backgroundColor: `var(--heatmap-${lvl})` }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        )}

        {state.status === 'fallback' && (
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5 lg:gap-3">
            {footprintCards.map((card, index) => (
              <a
                key={card.name}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-lg border p-3 transition-colors duration-150 lg:p-3.5 ${
                  index === 0 ? 'col-span-2 lg:col-span-1' : ''
                }`}
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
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
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div
                      className="font-display text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {card.name}
                    </div>
                    <div
                      className="mt-0.5 font-mono text-[10px]"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      {card.handle}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{ color: 'var(--accent-gold)' }}
                  />
                </div>

                <div
                  className="mt-3 font-mono text-[10px] leading-snug"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {card.detail}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
