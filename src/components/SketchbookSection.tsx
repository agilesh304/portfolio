import { ArrowUpRight } from 'lucide-react';
import { SKETCH_PIECES } from '../data/sketches';
import type { ThemeMode } from '../types/theme';
import { SectionHeader } from './SectionHeader';

interface SketchbookSectionProps {
  theme: ThemeMode;
  onSelectSketch: (index: number) => void;
}

function SketchCornerCrosshairs() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2.5 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2.5 select-none font-mono text-[11px] leading-none opacity-65"
        style={{ color: 'var(--accent-gold)' }}
      >
        +
      </span>
    </>
  );
}

export function SketchbookSection({ theme, onSelectSketch }: SketchbookSectionProps) {
  const featured = SKETCH_PIECES[0];
  const galleryItems = SKETCH_PIECES.slice(1);
  const isSketchTheme = theme === 'sketch';

  return (
    <section
      id="sketchbook"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-2 sm:px-8 sm:pb-24 lg:pb-28"
    >
      <SectionHeader
        index="04"
        title="SKETCHBOOK"
        tamilTitle="ஓவியங்கள்"
        note="Before code, ideas start with graphite on grid paper."
      />

      {/* Featured Editorial Anchor Banner: Dr. A.P.J. Abdul Kalam */}
      <article
        className="relative mb-6 rounded-xl border p-4 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <SketchCornerCrosshairs />

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 5 Cols: Authentic Desk Flat-Lay */}
          <div className="min-w-0 lg:col-span-5">
            <button
              type="button"
              onClick={() => onSelectSketch(0)}
              aria-label={`Inspect ${featured.title} in full view`}
              className={`group block w-full overflow-hidden rounded-lg border text-left transition-colors duration-200 cursor-pointer ${
                isSketchTheme ? 'p-2' : ''
              }`}
              style={{
                backgroundColor: isSketchTheme ? 'var(--bg-canvas)' : 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-sm lg:aspect-[4/3]">
                <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                  <img
                    src={featured.src}
                    alt={featured.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full scale-[1.08] object-cover object-[50%_34%] transition-all duration-300 ${
                      isSketchTheme
                        ? ''
                        : 'brightness-[0.88] contrast-[1.06] saturate-[0.82] group-hover:brightness-100 group-hover:contrast-100 group-hover:saturate-100'
                    }`}
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Right 7 Cols: Editorial Quote & Context */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-7">
            <span
              className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-gold)' }}
            >
              FEATURED STUDY // GRAPHITE ON GRID PAPER
            </span>

            <blockquote className="mt-4 space-y-3">
              <p
                className="font-tamil text-lg font-medium leading-relaxed sm:text-xl"
                style={{ color: 'var(--text-primary)' }}
              >
                &ldquo;நீ எண்ணுவது விண்ணாக இருந்தாலும், உன் உழைப்பால் உன்னை வந்து சேரும்.&rdquo;
              </p>
              <p
                className="text-sm italic leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                &ldquo;Even if what you dream is the sky, your effort brings it to you.&rdquo;
              </p>
            </blockquote>

            <div
              className="my-5 h-px w-16"
              style={{ backgroundColor: 'var(--border-strong)' }}
            />

            <p
              className="max-w-xl text-sm leading-[1.68]"
              style={{ color: 'var(--text-secondary)' }}
            >
              What started as a childhood fascination with space and quiet night skies turned into
              measuring proportions line by line on ruled grid paper—the same patient habit that
              carries directly into designing and shipping software from scratch.
            </p>

            <button
              type="button"
              onClick={() => onSelectSketch(0)}
              className="mt-6 inline-flex h-9 items-center gap-1.5 rounded-sm border px-3.5 font-mono text-xs font-medium transition-colors duration-150 cursor-pointer"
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
              <span>Inspect Full Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            </button>
          </div>
        </div>
      </article>

      {/* Mobile Swipe Cue */}
      <div
        className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] lg:hidden"
        style={{ color: 'var(--text-muted)' }}
      >
        SWIPE 5 STUDIES · TAP TO INSPECT →
      </div>

      {/* Curated Gallery: Snap-scroll rail on mobile (< lg), 5-column grid on lg+ */}
      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
        {galleryItems.map((piece, idx) => {
          const pieceIndex = idx + 1;
          const imgFilterClass = isSketchTheme
            ? ''
            : 'brightness-[0.88] contrast-[1.06] saturate-[0.82] group-hover:brightness-100 group-hover:contrast-100 group-hover:saturate-100';

          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => onSelectSketch(pieceIndex)}
              aria-label={`Open ${piece.title} (${piece.medium})`}
              className={`group flex w-[74vw] max-w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border text-left transition-colors duration-200 cursor-pointer lg:w-auto lg:max-w-none ${
                isSketchTheme ? 'p-2' : ''
              }`}
              style={{
                backgroundColor: isSketchTheme ? 'var(--bg-canvas)' : 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              {/* Aspect-Locked 4:5 Viewport */}
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden ${
                  isSketchTheme ? 'rounded-sm border' : ''
                }`}
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                {piece.rotate === -90 ? (
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 overflow-hidden"
                    style={{ width: '125%', height: '80%' }}
                  >
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <img
                        src={piece.src}
                        alt={piece.alt}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${
                          piece.cardImageClass ?? 'object-right'
                        } transition-all duration-300 ${imgFilterClass}`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${
                        piece.cardImageClass ?? (piece.isPortrait ? 'object-top' : 'object-center')
                      } transition-all duration-300 ${imgFilterClass}`}
                    />
                  </div>
                )}
              </div>

              {/* Subtle Caption Bar */}
              <div
                className={`flex w-full flex-col justify-between gap-0.5 ${
                  isSketchTheme ? 'pt-2.5' : 'border-t px-3 py-2.5'
                }`}
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="truncate font-display text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {piece.title}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[10px]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {piece.indexLabel}
                  </span>
                </div>
                <span
                  className="truncate font-mono text-[10px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {piece.medium}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
