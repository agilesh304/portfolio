import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { WORLD_CLIPS, type WorldClip } from '../data/previews';

function wantsLessData(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData === true;
}

/**
 * Cloudflare Pages answers byte-range requests with the whole file, and Safari refuses to stream
 * video from a server like that. So each clip is fetched in full, once, and played from memory.
 */
function useClipUrl(clip: WorldClip, wanted: boolean, onError: () => void): string | undefined {
  const [urls, setUrls] = useState<Record<string, string>>({});
  const url = urls[clip.id];
  const latest = useRef({ urls, onError });
  latest.current = { urls, onError };

  useEffect(() => {
    if (!wanted || url) {
      return;
    }
    const controller = new AbortController();
    fetch(clip.video, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Clip failed: ${response.status}`);
        }
        return response.blob();
      })
      .then((blob) => {
        if (!controller.signal.aborted) {
          setUrls((prev) => ({ ...prev, [clip.id]: URL.createObjectURL(blob) }));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          latest.current.onError();
        }
      });
    return () => controller.abort();
  }, [clip, wanted, url]);

  useEffect(() => () => Object.values(latest.current.urls).forEach(URL.revokeObjectURL), []);

  return url;
}

export function WorldStage() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const [clip, setClip] = useState<WorldClip>(WORLD_CLIPS[0]);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion && !wantsLessData());
  // The poster stays up until the first frame of this clip is really on screen
  const [startedId, setStartedId] = useState<string | null>(null);

  const active = playing && inView;
  const url = useClipUrl(clip, active, () => setPlaying(false));

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !url) {
      return;
    }
    if (!active) {
      video.pause();
      return;
    }
    video.play().catch((error: unknown) => {
      // Low Power Mode and similar settings block autoplay: fall back to the play button
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setPlaying(false);
      }
    });
  }, [active, url]);

  return (
    <div className="grid gap-px bg-[var(--border-subtle)] lg:grid-cols-[5fr_1fr]">
      <div ref={stageRef} className="relative aspect-video overflow-hidden bg-[#0B0D13]">
        <img
          key={`${clip.id}-poster`}
          src={clip.poster}
          alt={`MVIT World, ${clip.label}: ${clip.caption}`}
          width={1120}
          height={630}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {url && (
          <video
            key={clip.id}
            ref={videoRef}
            src={url}
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setStartedId(clip.id)}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: startedId === clip.id ? 1 : 0 }}
          />
        )}

        <div className="media-scrim absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-3.5 pb-3 pt-14 sm:px-5 sm:pb-4">
          <p className="min-w-0 text-[#ECEFF4]" aria-live="polite">
            <span className="block font-display text-sm font-semibold leading-tight sm:text-lg">
              {clip.label}
            </span>
            <span className="mt-0.5 block text-xs leading-snug text-[#ECEFF4]/85 sm:text-[13px]">
              {clip.caption}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            aria-label={playing ? 'Pause the clip' : 'Play the clip'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#0B0D13]/60 text-[#ECEFF4] transition-colors duration-150 hover:bg-[#0B0D13] cursor-pointer"
          >
            {playing ? (
              <Pause className="h-4 w-4" fill="currentColor" strokeWidth={0} />
            ) : (
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" strokeWidth={0} />
            )}
          </button>
        </div>
      </div>

      <div
        role="group"
        aria-label="Choose a clip"
        className="grid grid-cols-5 gap-px lg:grid-cols-1 lg:grid-rows-5"
      >
        {WORLD_CLIPS.map((option) => {
          const isActive = option.id === clip.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              aria-label={option.label}
              onClick={() => setClip(option)}
              className="group/clip relative aspect-[4/3] min-h-0 overflow-hidden bg-[#0B0D13] cursor-pointer focus-visible:outline-offset-[-3px] sm:aspect-video lg:aspect-auto"
            >
              <img
                src={option.thumb}
                alt=""
                width={320}
                height={180}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 group-hover/clip:opacity-100 ${
                  isActive ? 'opacity-100' : 'opacity-60'
                }`}
              />
              <span className="media-scrim absolute inset-x-0 bottom-0 hidden px-2.5 pb-1.5 pt-6 text-left text-xs font-medium text-[#ECEFF4] sm:block">
                {option.label}
              </span>
              {isActive && (
                <span aria-hidden="true" className="absolute inset-0 border-2 border-[#E8B949]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
