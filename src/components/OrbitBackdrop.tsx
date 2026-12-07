import type { CSSProperties } from 'react';
import type { ThemeMode } from '../types/theme';

interface StarDot {
  id: string;
  x: number;
  y: number;
  size: number;
  gold?: boolean;
  duration: string;
  delay: string;
  minOpacity: number;
  maxOpacity: number;
}

const STAR_FIELD: StarDot[] = [
  { id: 's1', x: 7, y: 12, size: 2, duration: '7.4s', delay: '0s', minOpacity: 0.16, maxOpacity: 0.54 },
  { id: 's2', x: 18, y: 26, size: 2.5, gold: true, duration: '8.8s', delay: '1.2s', minOpacity: 0.24, maxOpacity: 0.72 },
  { id: 's3', x: 31, y: 11, size: 1.5, duration: '6.6s', delay: '2.1s', minOpacity: 0.14, maxOpacity: 0.48 },
  { id: 's4', x: 44, y: 21, size: 2, duration: '9.1s', delay: '0.6s', minOpacity: 0.15, maxOpacity: 0.52 },
  { id: 's5', x: 58, y: 9, size: 2, duration: '7.9s', delay: '3.0s', minOpacity: 0.18, maxOpacity: 0.62 },
  { id: 's6', x: 71, y: 19, size: 1.5, duration: '6.8s', delay: '1.7s', minOpacity: 0.14, maxOpacity: 0.50 },
  { id: 's7', x: 83, y: 13, size: 3, gold: true, duration: '9.6s', delay: '0.4s', minOpacity: 0.24, maxOpacity: 0.78 },
  { id: 's8', x: 93, y: 27, size: 1.5, duration: '7.2s', delay: '2.5s', minOpacity: 0.15, maxOpacity: 0.45 },
  { id: 's9', x: 12, y: 47, size: 1.5, duration: '8.2s', delay: '1.9s', minOpacity: 0.14, maxOpacity: 0.48 },
  { id: 's10', x: 26, y: 61, size: 2, duration: '7.5s', delay: '0.8s', minOpacity: 0.16, maxOpacity: 0.58 },
  { id: 's11', x: 41, y: 43, size: 1.5, duration: '6.4s', delay: '3.4s', minOpacity: 0.12, maxOpacity: 0.42 },
  { id: 's12', x: 54, y: 56, size: 2.5, gold: true, duration: '8.9s', delay: '1.1s', minOpacity: 0.22, maxOpacity: 0.70 },
  { id: 's13', x: 66, y: 42, size: 2, duration: '7.7s', delay: '2.8s', minOpacity: 0.15, maxOpacity: 0.52 },
  { id: 's14', x: 79, y: 53, size: 1.5, duration: '6.9s', delay: '0.3s', minOpacity: 0.14, maxOpacity: 0.46 },
  { id: 's15', x: 90, y: 46, size: 2, duration: '8.4s', delay: '2.0s', minOpacity: 0.18, maxOpacity: 0.58 },
  { id: 's16', x: 6, y: 76, size: 2, duration: '7.6s', delay: '1.4s', minOpacity: 0.16, maxOpacity: 0.54 },
  { id: 's17', x: 22, y: 84, size: 1.5, duration: '6.5s', delay: '2.9s', minOpacity: 0.12, maxOpacity: 0.45 },
  { id: 's18', x: 36, y: 73, size: 2.5, gold: true, duration: '9.4s', delay: '0.7s', minOpacity: 0.22, maxOpacity: 0.72 },
  { id: 's19', x: 49, y: 88, size: 2, duration: '7.1s', delay: '3.1s', minOpacity: 0.15, maxOpacity: 0.50 },
  { id: 's20', x: 63, y: 78, size: 1.5, duration: '8.0s', delay: '1.5s', minOpacity: 0.13, maxOpacity: 0.44 },
  { id: 's21', x: 75, y: 89, size: 2, duration: '7.8s', delay: '0.2s', minOpacity: 0.18, maxOpacity: 0.60 },
  { id: 's22', x: 88, y: 74, size: 2, duration: '8.6s', delay: '2.3s', minOpacity: 0.14, maxOpacity: 0.50 },
  { id: 's23', x: 95, y: 86, size: 1.5, duration: '6.7s', delay: '1.0s', minOpacity: 0.12, maxOpacity: 0.42 },
];

interface OrbitBackdropProps {
  theme: ThemeMode;
}

export function OrbitBackdrop({ theme }: OrbitBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden proportion-grid-bg"
    >
      <div
        className="orbit-star-drift absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: theme === 'orbit' ? 1 : 0,
        }}
      >
        {STAR_FIELD.map((star) => {
          const style = {
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.gold ? '#E8B949' : '#ECEFF4',
            '--star-duration': star.duration,
            '--star-delay': star.delay,
            '--star-min-opacity': star.minOpacity,
            '--star-max-opacity': star.maxOpacity,
          } as CSSProperties;

          return (
            <span
              key={star.id}
              className="orbit-star-dot absolute rounded-full"
              style={style}
            />
          );
        })}
      </div>
    </div>
  );
}
