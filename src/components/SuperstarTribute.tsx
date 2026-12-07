import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface SuperstarTributeProps {
  active: boolean;
  onDismiss: () => void;
}

const CONSTELLATION_NODES = [
  { x: 14, y: 22, r: 2, gold: true },
  { x: 24, y: 34, r: 1.5, gold: false },
  { x: 32, y: 18, r: 1.5, gold: false },
  { x: 43, y: 27, r: 2.2, gold: true },
  { x: 56, y: 16, r: 1.5, gold: false },
  { x: 67, y: 29, r: 2, gold: true },
  { x: 78, y: 19, r: 1.5, gold: false },
  { x: 86, y: 31, r: 2.2, gold: true },
  { x: 19, y: 69, r: 1.5, gold: false },
  { x: 31, y: 78, r: 2, gold: true },
  { x: 45, y: 71, r: 1.5, gold: false },
  { x: 61, y: 77, r: 2.2, gold: true },
  { x: 75, y: 68, r: 1.5, gold: false },
  { x: 85, y: 79, r: 2, gold: true },
];

export function SuperstarTribute({ active, onDismiss }: SuperstarTributeProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active) {
      return;
    }

    const timer = window.setTimeout(onDismiss, 1800);
    return () => window.clearTimeout(timer);
  }, [active, onDismiss]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-live="polite"
          onClick={onDismiss}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D13]/88 px-6 backdrop-blur-sm cursor-pointer"
        >
          {/* Minimal Golden Dot-Matrix Constellation Pulse */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CONSTELLATION_NODES.map((node, idx) => (
              <motion.span
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.8 }
                    : { opacity: [0, 0.95, 0.35], scale: [0.5, 1.3, 1] }
                }
                transition={{ duration: 1.4, delay: idx * 0.03 }}
                className="absolute rounded-full"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  width: `${node.r * 2}px`,
                  height: `${node.r * 2}px`,
                  backgroundColor: node.gold ? '#E8B949' : '#ECEFF4',
                }}
              />
            ))}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 max-w-md rounded-xl border border-[#E8B949]/45 bg-[#121620]/95 px-6 py-5 text-center"
          >
            <div className="font-display text-lg font-semibold tracking-tight text-[#ECEFF4] sm:text-xl">
              <span className="mr-2 text-[#E8B949]">✦</span>
              QUIET PRESENCE. LOUD CRAFT.
            </div>
            <div className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[#9AA4B2]">
              Inspired by Superstar Rajinikanth · Puducherry → Orbit
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
