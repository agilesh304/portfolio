import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, Map as MapIcon } from 'lucide-react';
import {
  BUILDING_PATHS,
  CAMPUS_PLACES,
  CONSTELLATION_LINKS,
  GROUND_PATHS,
  MAP_HEIGHT,
  MAP_WIDTH,
  ROAD_PATHS,
  toMap,
} from '../data/campusMap';
import type { ThemeMode } from '../types/theme';

type MapView = 'blueprint' | 'constellation';
type WidgetView = MapView | 'network';

const VIEWS: { id: WidgetView; label: string }[] = [
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'constellation', label: 'Stars' },
  { id: 'network', label: 'Network' },
];

const placeAt = Object.fromEntries(CAMPUS_PLACES.map((place) => [place.id, toMap(place.at)]));

function CampusDrawing({ view, drawn }: { view: MapView; drawn: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const stroke = (delay: number, duration: number) => ({
    initial: prefersReducedMotion ? (false as const) : { pathLength: 0 },
    animate: { pathLength: drawn ? 1 : 0 },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {view === 'blueprint' ? (
        <>
          <defs>
            <pattern id="campus-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
              <line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-primary)" strokeWidth="0.5" opacity="0.28" />
            </pattern>
          </defs>
          {ROAD_PATHS.map((d, idx) => (
            <motion.path key={d} d={d} stroke="var(--accent-ink)" strokeWidth="0.9" opacity="0.55" {...stroke(idx * 0.08, 1)} />
          ))}
          {GROUND_PATHS.map((d, idx) => (
            <motion.path key={d} d={d} stroke="var(--text-secondary)" strokeWidth="0.6" opacity="0.8" {...stroke(0.2 + idx * 0.05, 0.8)} />
          ))}
          {BUILDING_PATHS.map((d, idx) => (
            <g key={d}>
              <motion.path
                d={d}
                fill="url(#campus-hatch)"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: drawn ? 1 : 0 }}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.8 + idx * 0.05 }}
              />
              {/* Two passes, slightly off each other, like a hand going over the line */}
              <motion.path d={d} stroke="var(--text-primary)" strokeWidth="0.9" {...stroke(0.25 + idx * 0.07, 0.9)} />
              <motion.path
                d={d}
                stroke="var(--text-primary)"
                strokeWidth="0.5"
                opacity="0.4"
                transform="translate(0.8 -0.6)"
                {...stroke(0.45 + idx * 0.07, 0.9)}
              />
            </g>
          ))}
        </>
      ) : (
        <>
          {[...GROUND_PATHS, ...BUILDING_PATHS].map((d) => (
            <path key={d} d={d} stroke="var(--text-primary)" strokeWidth="0.5" opacity="0.16" />
          ))}
          {CONSTELLATION_LINKS.map(([from, to], idx) => (
            <motion.path
              key={`${from}-${to}`}
              d={`M ${placeAt[from].x} ${placeAt[from].y} L ${placeAt[to].x} ${placeAt[to].y}`}
              stroke="var(--accent-gold)"
              strokeWidth="0.7"
              opacity="0.65"
              {...stroke(idx * 0.11, 0.5)}
            />
          ))}
        </>
      )}
    </svg>
  );
}

function CampusMap({ view, drawn }: { view: MapView; drawn: boolean }) {
  const [activeId, setActiveId] = useState('ground');
  const active = CAMPUS_PLACES.find((place) => place.id === activeId) ?? CAMPUS_PLACES[0];

  return (
    <>
      <div className="relative w-full" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
        <CampusDrawing key={view} view={view} drawn={drawn} />

        {CAMPUS_PLACES.map((place) => {
          const { x, y } = toMap(place.at);
          const isActive = place.id === activeId;
          return (
            <button
              key={place.id}
              type="button"
              aria-label={place.title}
              aria-pressed={isActive}
              onClick={() => setActiveId(place.id)}
              className="group absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full cursor-pointer"
              style={{
                left: `${(x / MAP_WIDTH) * 100}%`,
                top: `${(y / MAP_HEIGHT) * 100}%`,
              }}
            >
              {view === 'constellation' ? (
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className={`transition-transform duration-200 group-hover:scale-125 ${isActive ? 'h-4 w-4' : 'h-2.5 w-2.5'}`}
                >
                  <path
                    d="M6 0 L7.3 4.7 L12 6 L7.3 7.3 L6 12 L4.7 7.3 L0 6 L4.7 4.7 Z"
                    fill={isActive ? 'var(--accent-gold)' : 'var(--text-primary)'}
                  />
                </svg>
              ) : (
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border-[1.5px] transition-transform duration-200 group-hover:scale-125"
                  style={{
                    borderColor: 'var(--accent-gold)',
                    backgroundColor: isActive ? 'var(--accent-gold)' : 'var(--bg-canvas)',
                  }}
                />
              )}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm px-0.5 font-mono text-[9.5px] leading-tight sm:text-[10px] ${
                  place.labelSide === 'above' ? 'bottom-[22px]' : 'top-[22px]'
                }`}
                style={{
                  color: isActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 78%, transparent)',
                }}
              >
                {place.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-2 min-h-[74px] rounded-md border px-3 py-2.5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="font-display text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          {active.title}
        </div>
        <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {active.detail}
        </p>
      </div>
    </>
  );
}

interface NetworkBoxProps {
  title: string;
  detail: string;
  active?: boolean;
}

function NetworkBox({ title, detail, active = true }: NetworkBoxProps) {
  return (
    <div
      className="rounded-md border px-3 py-2.5 transition-colors duration-200"
      style={{
        backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
        borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
        borderStyle: active ? 'solid' : 'dashed',
      }}
    >
      <div
        className="font-display text-[13px] font-semibold leading-snug"
        style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
      >
        {title}
      </div>
      <p className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
        {detail}
      </p>
    </div>
  );
}

function NetworkDiagram() {
  const [roomUp, setRoomUp] = useState(true);
  const arrow = (
    <div className="flex justify-center py-1" aria-hidden="true">
      <ArrowDown className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
    </div>
  );

  return (
    <div className="flex h-full flex-col justify-center">
      <NetworkBox title="Player’s browser" detail="Checks whether the campus room is available, then connects." />
      {arrow}
      <div className="grid grid-cols-2 gap-2" aria-live="polite">
        <NetworkBox
          active={roomUp}
          title="Durable Object room"
          detail={roomUp ? 'In use. Everyone shares one campus, designed for about 50.' : 'Unavailable, full or near its daily budget.'}
        />
        <NetworkBox
          active={!roomUp}
          title="PeerJS channels"
          detail={roomUp ? 'Standing by as the fallback.' : 'In use. Players connect peer to peer.'}
        />
      </div>
      {arrow}
      <NetworkBox
        title="Edge functions + Supabase"
        detail="Votes cached at the edge for five minutes. Supabase keeps the visit count and the PeerJS head count."
      />
      <button
        type="button"
        aria-pressed={!roomUp}
        onClick={() => setRoomUp((prev) => !prev)}
        className="mt-3 inline-flex h-9 items-center justify-center rounded-sm border px-3 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer"
        style={{
          backgroundColor: 'var(--gold-wash)',
          borderColor: 'var(--border-strong)',
          color: 'var(--accent-gold)',
        }}
      >
        {roomUp ? 'Take the room offline' : 'Bring the room back'}
      </button>
    </div>
  );
}

export function CampusMapWidget({ theme }: { theme: ThemeMode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const drawn = useInView(rootRef, { once: true, amount: 0.3 });
  // Sketch Light opens on the pencil plan, Orbit Dark on the stars, until the visitor picks a view
  const [picked, setPicked] = useState<WidgetView | null>(null);
  const view = picked ?? (theme === 'sketch' ? 'blueprint' : 'constellation');

  useEffect(() => {
    setPicked((prev) => (prev === 'network' ? prev : null));
  }, [theme]);

  return (
    <div
      ref={rootRef}
      className="flex h-full flex-col overflow-hidden rounded-lg border"
      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="hidden items-center gap-2 sm:flex">
          <MapIcon className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-gold)' }} />
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            Campus map
          </span>
        </div>
        <div role="group" aria-label="Map view" className="flex w-full items-center gap-1 sm:w-auto">
          {VIEWS.map((option) => {
            const isActive = view === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setPicked(option.id)}
                className="flex-1 rounded-sm px-2 py-1.5 font-mono text-[11px] font-medium sm:flex-none sm:py-1 transition-colors duration-150 cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--gold-fill)' : 'transparent',
                  color: isActive ? '#0B0D13' : 'var(--text-secondary)',
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 p-3">
        {view === 'network' ? <NetworkDiagram /> : <CampusMap view={view} drawn={drawn} />}
      </div>

      <div
        className="border-t px-3 py-2 font-mono text-[10px] leading-snug"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-muted)',
        }}
      >
        {view === 'network'
          ? '* Diagram of the design, not live traffic'
          : '* Redrawn from the game’s own campus layout · Tap a place'}
      </div>
    </div>
  );
}
