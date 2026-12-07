import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import type { ThemeMode } from '../types/theme';

interface HeroProps {
  theme: ThemeMode;
  onNotify: (message: string) => void;
}

const PROOF_ITEMS = [
  { label: 'ACADEMIC', value: '8.86 CGPA', gold: true },
  { label: 'GRADUATION', value: 'Class of 2027', gold: false },
  { label: 'NATIONAL', value: 'UIP 17 Shortlisted', gold: false },
  { label: 'INSTITUTION', value: 'MVIT, Puducherry', gold: false },
];

const EMAIL_ADDRESS = 'agilesh304@gmail.com';
const MVIT_CODE_URL = 'https://bb-campus-platform.vercel.app/';

export function Hero({ theme, onNotify }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const [pointerSpot, setPointerSpot] = useState<{
    active: boolean;
    x: number;
    y: number;
    nx: number;
    ny: number;
  }>({
    active: false,
    x: 50,
    y: 48,
    nx: 0,
    ny: 0,
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onNotify(`Copied · ${EMAIL_ADDRESS}`);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  const handleExploreWork = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const workSection = document.querySelector('#work');
    if (workSection) {
      event.preventDefault();
      workSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') {
      return;
    }
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      return;
    }
    const xPct = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    const nx = (xPct - 50) / 50;
    const ny = (50 - yPct) / 50;
    setPointerSpot({ active: true, x: xPct, y: yPct, nx, ny });
  };

  const handlePointerLeave = () => {
    setPointerSpot((prev) => ({ ...prev, active: false, nx: 0, ny: 0 }));
  };

  const liveCoords = pointerSpot.active
    ? `${(11.94 + pointerSpot.ny * 0.03).toFixed(3)}°N · ${(79.8 + pointerSpot.nx * 0.03).toFixed(3)}°E`
    : '11.94°N · 79.80°E';

  const enterAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
      };

  const frameAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] lg:gap-x-14">
        {/* Top-Left Block: Eyebrow Badge + H1 (renders first on both mobile and desktop) */}
        <motion.div
          {...enterAnimation}
          className="flex min-w-0 flex-col items-start lg:col-start-1 lg:row-start-1 lg:self-end"
        >
          {/* Eyebrow Badge with subtle Tamil suffix */}
          <div
            className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.11em] sm:mb-6 sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-gold)' }}
            />
            <span>PUDUCHERRY · B.TECH AI &amp; ML</span>
            <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
              ·
            </span>
            <span className="font-tamil text-xs normal-case tracking-normal opacity-65">
              அகிலேஷ்
            </span>
          </div>

          {/* Crisp H1 Lockup */}
          <h1 className="font-display text-[1.85rem] min-[375px]:text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] lg:tracking-[-0.025em]">
            <span className="block whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
              Quiet observer<span style={{ color: 'var(--accent-gold)' }}>.</span>
            </span>
            <span className="block whitespace-nowrap" style={{ color: 'var(--text-soft-primary)' }}>
              Real-world builder<span style={{ color: 'var(--accent-gold)' }}>.</span>
            </span>
          </h1>
        </motion.div>

        {/* Editorial Framed Viewport: Immediately after H1 on mobile, Right Column spanning rows on desktop */}
        <motion.div
          {...frameAnimation}
          className="relative mt-5 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center"
        >
          <div className="relative p-2 sm:p-3">
            {/* Corner Crosshairs (+) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 select-none font-mono text-xs leading-none"
              style={{ color: 'var(--accent-gold)' }}
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 select-none font-mono text-xs leading-none"
              style={{ color: 'var(--accent-gold)' }}
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 select-none font-mono text-xs leading-none"
              style={{ color: 'var(--accent-gold)' }}
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 select-none font-mono text-xs leading-none"
              style={{ color: 'var(--accent-gold)' }}
            >
              +
            </span>

            {/* 1px Bordered Viewport */}
            <figure
              className="relative overflow-hidden border"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div
                ref={frameRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="hero-silhouette-frame relative aspect-[16/9] w-full overflow-hidden lg:aspect-[16/10]"
              >
                {/* Interactive 180px radial gold spotlight behind glass in Orbit Dark */}
                {theme === 'orbit' && !prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                    style={{
                      opacity: pointerSpot.active ? 1 : 0,
                      background: `radial-gradient(180px circle at ${pointerSpot.x}% ${pointerSpot.y}%, rgba(232, 185, 73, 0.14), transparent 72%)`,
                      mixBlendMode: 'screen',
                    }}
                  />
                )}

                <img
                  src="/assets/hero-silhouette.webp"
                  alt="Silhouette of Agilesh S looking out a gridded window in Puducherry"
                  fetchPriority="high"
                  decoding="sync"
                  className="hero-silhouette-img h-full w-full object-cover object-[50%_46%]"
                />

                {/* Overlay Layer 1: Warm Observatory Tint (Orbit Dark) */}
                <div
                  aria-hidden="true"
                  className="hero-silhouette-observatory-color pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="hero-silhouette-observatory-tint pointer-events-none absolute inset-0"
                />

                {/* Overlay Layer 2: Edge Vignette + Fine Film Grain */}
                <div
                  aria-hidden="true"
                  className="hero-silhouette-vignette pointer-events-none absolute inset-0 z-20"
                />
                <div
                  aria-hidden="true"
                  className="hero-silhouette-grain pointer-events-none absolute inset-0 z-20"
                />

                {/* Sketch Light Paper Wash */}
                <div
                  aria-hidden="true"
                  className="hero-silhouette-paper-wash pointer-events-none absolute inset-0 z-20"
                />
              </div>

              {/* Minimal Editorial Viewport Footer Strip */}
              <figcaption
                className="flex items-center justify-between border-t px-3 py-2 font-mono text-[10px] uppercase tracking-[0.11em] sm:px-3.5 sm:py-2.5"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-muted)',
                }}
              >
                <span>FIG. 00 // PUDUCHERRY WINDOW</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-gold)' }}>
                  {pointerSpot.active ? liveCoords : 'SILENT ORBIT'}
                </span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* Bottom-Left Block: Bio + CTAs + Proof Strip */}
        <motion.div
          {...enterAnimation}
          className="mt-5 flex min-w-0 flex-col items-start lg:col-start-1 lg:row-start-2 lg:mt-6 lg:self-start"
        >
          {/* 2-line Bio from DESIGN_SPEC.md */}
          <p
            className="max-w-xl text-[15px] leading-[1.64] sm:text-[17px] sm:leading-[1.68]"
            style={{ color: 'var(--text-secondary)' }}
          >
            B.Tech AI &amp; ML student at MVIT, Puducherry (Class of 2027). I sketch ideas on
            paper and build practical software &amp; ML systems through code and AI.
          </p>

          {/* Responsive CTA Row: 2-col grid + full-width link on mobile, inline flex on sm+ */}
          <div className="mt-6 grid w-full grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#work"
              onClick={handleExploreWork}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium transition-colors duration-150 sm:w-auto sm:px-5"
              style={{
                backgroundColor: 'var(--cta-primary-bg)',
                color: 'var(--cta-primary-text)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--cta-primary-hover)';
                e.currentTarget.style.color = '#0B0D13';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--cta-primary-bg)';
                e.currentTarget.style.color = 'var(--cta-primary-text)';
              }}
            >
              <span>Explore Work</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border px-3 text-sm font-medium transition-colors duration-150 cursor-pointer sm:w-auto sm:px-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: copied ? 'var(--border-strong)' : 'var(--border-subtle)',
                color: copied ? 'var(--accent-gold)' : 'var(--text-primary)',
              }}
              onMouseEnter={(e) => {
                if (!copied) {
                  e.currentTarget.style.borderColor = 'var(--border-strong)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                }
              }}
              onMouseLeave={(e) => {
                if (!copied) {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
                }
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
                  <span className="truncate">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={MVIT_CODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-sm border px-4 font-mono text-xs font-medium tracking-[0.04em] transition-colors duration-150 sm:col-span-1 sm:w-auto"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)';
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span>Live: MVIT CODE</span>
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            </a>
          </div>

          {/* 4-Column Proof Strip: 2x2 boxed telemetry grid on mobile, clean 4-col hairline row on lg+ */}
          <dl
            className="hero-proof-strip mt-6 grid w-full grid-cols-2 gap-3 rounded-xl border p-3.5 lg:mt-10 lg:grid-cols-4 lg:gap-4 lg:rounded-none lg:border-0 lg:border-t lg:p-0 lg:pt-6"
            style={{
              borderColor: 'var(--border-subtle)',
            }}
          >
            {PROOF_ITEMS.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col justify-start ${
                  index > 0 ? 'lg:border-l lg:pl-4' : ''
                }`}
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <dt
                  className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.label}
                </dt>
                <dd
                  className="mt-1 whitespace-nowrap font-display text-[13px] font-medium leading-snug tracking-tight xl:text-[14px]"
                  style={{
                    color: item.gold ? 'var(--accent-gold)' : 'var(--text-primary)',
                  }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
