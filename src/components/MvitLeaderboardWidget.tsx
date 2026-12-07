import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpDown, Globe } from 'lucide-react';
import {
  LEADERBOARD_SAMPLE_DATA,
  type DepartmentFilter,
} from '../data/projects';

const DEPARTMENTS: DepartmentFilter[] = ['All', 'AI & ML', 'CSE', 'IT'];

type SortMode = 'score' | 'streak';

export function MvitLeaderboardWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [department, setDepartment] = useState<DepartmentFilter>('All');
  const [sortBy, setSortBy] = useState<SortMode>('score');

  const visibleRows = useMemo(() => {
    const filtered =
      department === 'All'
        ? LEADERBOARD_SAMPLE_DATA
        : LEADERBOARD_SAMPLE_DATA.filter((row) => row.department === department);

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'streak') {
        return b.weeklyStreak - a.weeklyStreak || b.score - a.score;
      }
      return b.score - a.score;
    });

    return sorted.slice(0, 5);
  }, [department, sortBy]);

  const maxMetric = useMemo(() => {
    if (visibleRows.length === 0) {
      return 1;
    }
    return Math.max(
      ...visibleRows.map((row) => (sortBy === 'streak' ? row.weeklyStreak : row.score)),
    );
  }, [visibleRows, sortBy]);

  const toggleSort = () => {
    setSortBy((prev) => (prev === 'score' ? 'streak' : 'score'));
  };

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-lg border"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Top Browser/App Viewport Strip */}
      <div
        className="flex items-center justify-between gap-2 border-b px-3.5 py-2.5"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-gold)' }} />
          <span
            className="truncate font-mono text-[11px] tracking-tight"
            style={{ color: 'var(--text-secondary)' }}
          >
            bb-campus-platform.vercel.app
          </span>
        </div>

        <span
          className="shrink-0 rounded-sm border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em]"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--gold-wash)',
            color: 'var(--accent-gold)',
          }}
        >
          INTERACTIVE PREVIEW
        </span>
      </div>

      {/* Filter Tabs + Sort Toggle */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div
          role="tablist"
          aria-label="Filter leaderboard by department"
          className="flex flex-wrap items-center gap-1"
        >
          {DEPARTMENTS.map((tab) => {
            const active = department === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDepartment(tab)}
                className="relative rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer"
                style={{
                  color: active ? '#0B0D13' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'mvit-dept-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-sm"
                    style={{ backgroundColor: 'var(--accent-gold)' }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleSort}
          className="inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-strong)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
        >
          <ArrowUpDown className="h-3 w-3" style={{ color: 'var(--accent-gold)' }} />
          <span>{sortBy === 'score' ? 'Sort: Score ↓' : 'Sort: Streak ↓'}</span>
        </button>
      </div>

      {/* Leaderboard Rows */}
      <div className="flex-1 px-3.5">
        {visibleRows.map((row, idx) => {
          const rankNumber = `#0${idx + 1}`;
          const currentMetric = sortBy === 'streak' ? row.weeklyStreak : row.score;
          const pct = Math.max(18, Math.round((currentMetric / maxMetric) * 100));
          const isLeader = idx === 0;

          return (
            <div
              key={row.id}
              className={`flex items-center justify-between gap-3 py-2.5 ${
                idx > 0 ? 'border-t' : ''
              }`}
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="w-6 shrink-0 font-mono text-[11px] font-medium tabular-nums"
                  style={{ color: isLeader ? 'var(--accent-gold)' : 'var(--text-muted)' }}
                >
                  {rankNumber}
                </span>

                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border font-mono text-[10px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isLeader ? 'var(--border-strong)' : 'var(--border-subtle)',
                    color: isLeader ? 'var(--accent-gold)' : 'var(--text-primary)',
                  }}
                >
                  {row.initials}
                </span>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="truncate font-mono text-xs font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {row.handle}
                    </span>
                    <span
                      className="hidden rounded-sm border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.06em] sm:inline-block"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {row.department}
                    </span>
                  </div>
                  <div
                    className="font-mono text-[10px] tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {row.solved} solved · {row.weeklyStreak}d streak
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-1">
                <span
                  className="font-mono text-[11px] font-medium tabular-nums"
                  style={{ color: isLeader ? 'var(--accent-gold)' : 'var(--text-primary)' }}
                >
                  {sortBy === 'streak' ? `${row.weeklyStreak}d` : `${row.score} pts`}
                </span>
                <div
                  className="h-1.5 w-16 overflow-hidden rounded-full sm:w-20"
                  style={{ backgroundColor: 'var(--bg-surface-hover)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: isLeader ? 'var(--accent-gold)' : 'var(--accent-ink)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest Footer Caption */}
      <div
        className="border-t px-3.5 py-2 font-mono text-[10px] leading-snug"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-muted)',
        }}
      >
        * Interactive UI preview using illustrative sample data · Live data on deployed app
      </div>
    </div>
  );
}
