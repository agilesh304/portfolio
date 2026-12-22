import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Grid3x3, X } from 'lucide-react';
import type { SketchPiece } from '../data/sketches';
import { useDialogFocus } from '../hooks/useDialogFocus';

interface SketchLightboxProps {
  pieces: SketchPiece[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/** Eight squares across, with centre and diagonal guides, laid over the drawing */
function ProportionGrid() {
  return (
    <div
      aria-hidden="true"
      className="lightbox-proportion-grid pointer-events-none absolute inset-0 overflow-hidden rounded-sm"
    >
      <div className="lightbox-proportion-cells absolute inset-0" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0 0 L100 100 M100 0 L0 100 M50 0 V100 M0 50 H100"
          fill="none"
          stroke="#E8B949"
          strokeWidth="1.25"
          opacity="0.75"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function SketchLightbox({
  pieces,
  activeIndex,
  onClose,
  onNavigate,
}: SketchLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showGrid, setShowGrid] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const current = activeIndex !== null ? pieces[activeIndex] ?? null : null;

  useDialogFocus(activeIndex !== null, dialogRef);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + pieces.length) % pieces.length);
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % pieces.length);
      } else if (event.key.toLowerCase() === 'g' && !event.metaKey && !event.ctrlKey) {
        setShowGrid((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, pieces.length, onClose, onNavigate]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + pieces.length) % pieces.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % pieces.length);
  };

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={`Artwork viewer: ${current.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0D13]/92 p-4 outline-none backdrop-blur-md sm:p-6"
        >
          {/* Click-outside scrim */}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close artwork lightbox"
            onClick={onClose}
            className="fixed inset-0 cursor-pointer"
          />

          {/* Top Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.08em] text-[#9AA4B2]">
              Sketchbook ·{' '}
              <span className="text-[#E8B949]">
                {current.indexLabel} / 0{pieces.length}
              </span>
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#ECEFF4]/15 bg-[#121620] text-[#ECEFF4] transition-colors hover:border-[#E8B949]/60 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center Uncropped Artwork */}
          <div className="pointer-events-none relative z-10 my-auto flex flex-1 items-center justify-center py-4">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-center justify-center"
            >
              {current.rotate === -90 ? (
                <div className="flex h-[56vh] w-[88vw] sm:h-[74vh] max-w-3xl items-center justify-center overflow-hidden">
                  <div className="relative shrink-0 -rotate-90">
                    <img
                      src={current.src}
                      alt={current.alt}
                      decoding="async"
                      className="block rounded-sm border border-[#ECEFF4]/15 object-contain shadow-2xl"
                      style={{
                        maxWidth: 'min(70vh, 100%)',
                        maxHeight: '82vw',
                      }}
                    />
                    {showGrid && <ProportionGrid />}
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={current.src}
                    alt={current.alt}
                    decoding="async"
                    className="block max-h-[56vh] sm:max-h-[72vh] max-w-[90vw] rounded-sm border border-[#ECEFF4]/15 object-contain shadow-2xl"
                  />
                  {showGrid && <ProportionGrid />}
                </div>
              )}
            </motion.div>
          </div>

          {/* Bottom Metadata & Navigation Strip */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-3 rounded-lg border border-[#ECEFF4]/12 bg-[#121620]/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-[#E8B949]">
                  {current.indexLabel} / 0{pieces.length}
                </span>
                <h3 className="font-display text-base font-semibold text-[#ECEFF4]">
                  {current.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#9AA4B2]">
                  · {current.medium}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#9AA4B2]">
                {current.caption}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={showGrid}
                onClick={() => setShowGrid((prev) => !prev)}
                title="Toggle the proportion grid (G)"
                className={`inline-flex h-8 items-center gap-1.5 rounded-sm border px-3 font-mono text-[11px] transition-colors cursor-pointer ${
                  showGrid
                    ? 'border-[#E8B949] bg-[#E8B949] text-[#0B0D13]'
                    : 'border-[#ECEFF4]/15 bg-[#0B0D13] text-[#ECEFF4] hover:border-[#E8B949]/60'
                }`}
              >
                <Grid3x3 className="h-3.5 w-3.5" />
                <span>Proportion grid</span>
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous artwork"
                className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-[#ECEFF4]/15 bg-[#0B0D13] px-3 font-mono text-[11px] text-[#ECEFF4] transition-colors hover:border-[#E8B949]/60 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#E8B949]" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next artwork"
                className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-[#ECEFF4]/15 bg-[#0B0D13] px-3 font-mono text-[11px] text-[#ECEFF4] transition-colors hover:border-[#E8B949]/60 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E8B949]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
