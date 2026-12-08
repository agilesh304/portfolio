import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const INTRO_SESSION_KEY = 'silent-orbit-intro-seen';

// 3x5 dot-matrix glyph map for "AGILESH S"
const GLYPHS: Record<string, string[]> = {
  A: ['010', '101', '111', '101', '101'],
  G: ['011', '100', '101', '101', '011'],
  I: ['111', '010', '010', '010', '111'],
  L: ['100', '100', '100', '100', '111'],
  E: ['111', '100', '110', '100', '111'],
  S: ['011', '100', '010', '001', '110'],
  H: ['101', '101', '111', '101', '101'],
  ' ': ['00', '00', '00', '00', '00'],
};

interface MatrixDot {
  id: string;
  x: number;
  y: number;
  scatterX: number;
  scatterY: number;
  gold: boolean;
}

function buildMatrixDots(text: string): MatrixDot[] {
  const dots: MatrixDot[] = [];
  let cursorX = 0;

  for (let cIdx = 0; cIdx < text.length; cIdx++) {
    const ch = text[cIdx];
    const pattern = GLYPHS[ch] ?? GLYPHS[' '];
    const width = pattern[0].length;

    for (let row = 0; row < pattern.length; row++) {
      for (let col = 0; col < width; col++) {
        if (pattern[row][col] === '1') {
          const id = `${cIdx}-${row}-${col}`;
          const seed = (cIdx * 13 + row * 7 + col * 5) % 19;
          const scatterX = (seed - 9) * 5.2;
          const scatterY = (((cIdx * 11 + row * 3) % 15) - 7) * 5.4;
          dots.push({
            id,
            x: (cursorX + col) * 7 + 12,
            y: row * 7 + 12,
            scatterX,
            scatterY,
            gold: ch === 'S' && cIdx === text.length - 1 && row === 0 && col === 2,
          });
        }
      }
    }

    cursorX += width + 1;
  }

  return dots;
}

export function ConstellationIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const dots = useMemo(() => buildMatrixDots('AGILESH S'), []);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!visible) {
      return;
    }

    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    const timer = window.setTimeout(dismiss, 2650);
    const handleKey = () => dismiss();
    window.addEventListener('keydown', handleKey, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          role="presentation"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D13] px-6 cursor-pointer"
        >
          <svg
            viewBox="0 0 260 58"
            className="w-full max-w-[320px] overflow-visible"
            aria-label="Agilesh S constellation intro"
          >
            {dots.map((dot, idx) => (
              <motion.circle
                key={dot.id}
                cx={dot.x}
                cy={dot.y}
                r={dot.gold ? 2.1 : 1.55}
                fill={dot.gold ? '#E8B949' : '#ECEFF4'}
                initial={{
                  opacity: 0.14,
                  x: dot.scatterX,
                  y: dot.scatterY,
                }}
                animate={{
                  opacity: dot.gold ? [0.14, 1, 0.88, 1] : [0.14, 0.94, 0.7, 0.94],
                  x: 0,
                  y: 0,
                }}
                transition={{
                  x: {
                    duration: 0.55,
                    delay: (idx % 7) * 0.015,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  y: {
                    duration: 0.55,
                    delay: (idx % 7) * 0.015,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: 2.55,
                    delay: (idx % 7) * 0.015,
                    times: [0, 0.25, 0.65, 1],
                    ease: 'easeInOut',
                  },
                }}
              />
            ))}

            {/* Tiny 4-point gold star glint */}
            <motion.path
              d="M 247 8 L 248.4 12.6 L 253 14 L 248.4 15.4 L 247 20 L 245.6 15.4 L 241 14 L 245.6 12.6 Z"
              fill="#E8B949"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: [0, 1, 0.72, 1],
                scale: [0.4, 1.15, 0.96, 1],
              }}
              transition={{
                duration: 2.2,
                delay: 0.32,
                times: [0, 0.2, 0.6, 1],
              }}
              style={{ transformOrigin: '247px 14px' }}
            />
          </svg>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="mt-5 font-mono text-[10px] tracking-[0.14em] text-[#9AA4B2]"
          >
            Tap anywhere to skip
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
