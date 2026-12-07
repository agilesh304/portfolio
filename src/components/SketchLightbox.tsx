import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { SketchPiece } from '../data/sketches';

interface SketchLightboxProps {
  pieces: SketchPiece[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function SketchLightbox({
  pieces,
  activeIndex,
  onClose,
  onNavigate,
}: SketchLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const current = activeIndex !== null ? pieces[activeIndex] ?? null : null;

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
          role="dialog"
          aria-modal="true"
          aria-label={`Artwork viewer: ${current.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0D13]/92 p-4 backdrop-blur-md sm:p-6"
        >
          {/* Click-outside scrim */}
          <button
            type="button"
            aria-label="Close artwork lightbox"
            onClick={onClose}
            className="fixed inset-0 cursor-pointer"
          />

          {/* Top Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA4B2]">
              SKETCHBOOK //{' '}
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
                <div className="flex h-[74vh] w-[88vw] max-w-3xl items-center justify-center overflow-hidden">
                  <img
                    src={current.src}
                    alt={current.alt}
                    decoding="async"
                    className="-rotate-90 rounded-sm border border-[#ECEFF4]/15 object-contain shadow-2xl"
                    style={{
                      maxWidth: '70vh',
                      maxHeight: '82vw',
                    }}
                  />
                </div>
              ) : (
                <img
                  src={current.src}
                  alt={current.alt}
                  decoding="async"
                  className="max-h-[76vh] max-w-[90vw] rounded-sm border border-[#ECEFF4]/15 object-contain shadow-2xl"
                />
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

            <div className="flex shrink-0 items-center gap-2">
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
