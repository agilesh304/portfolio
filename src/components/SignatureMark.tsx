import { motion, useReducedMotion } from 'framer-motion';

interface SignatureMarkProps {
  className?: string;
}

export function SignatureMark({ className = 'h-7 w-auto' }: SignatureMarkProps) {
  const prefersReducedMotion = useReducedMotion();

  const strokes = [
    // Stylized "S." initial loop
    'M 18 14 C 11 12, 8 18, 15 21 C 21 24, 19 32, 10 31 C 7 30, 6 27, 9 25',
    // Dot after S
    'M 24 30 L 25 30',
    // "A" peak + crossbar + flow into "gilesh"
    'M 34 31 L 43 11 L 47 30 M 36 23 L 49 21',
    // "gilesh" continuous cursive stroke
    'M 57 22 C 52 21, 50 28, 55 29 C 59 29, 60 22, 60 22 L 58 37 C 57 41, 51 41, 53 36 C 55 32, 64 25, 67 21 L 66 29 C 68 29, 73 16, 76 11 C 77 10, 74 26, 76 29 C 78 30, 82 26, 84 23 C 87 20, 82 20, 81 25 C 80 29, 86 30, 91 23 C 93 21, 96 24, 94 28 C 93 30, 90 29, 92 26 C 95 22, 100 13, 102 10 L 99 29 C 102 24, 107 21, 109 25 L 109 29 C 111 29, 115 26, 119 23',
    // "i" dot + subtle underline flourish
    'M 67 16 L 68 16',
    'M 32 36 C 58 33, 92 32, 126 33',
  ];

  return (
    <svg
      viewBox="0 0 138 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="S. Agilesh handwritten signature"
      className={className}
    >
      {strokes.map((d, idx) => (
        <motion.path
          key={idx}
          d={d}
          stroke="currentColor"
          strokeWidth={idx === 5 ? 1.2 : 1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.25 }}
          whileInView={{ pathLength: 1, opacity: idx === 5 ? 0.65 : 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.45 + idx * 0.1,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
        />
      ))}
    </svg>
  );
}
