import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Pause,
  Play,
  Video,
  X,
} from 'lucide-react';
import { formatNaira, type PropertyConfig } from '../config/property';
import { parseWalkthroughVideo } from '../utils/video';

interface WalkthroughModalProps {
  property: PropertyConfig | null;
  onClose: () => void;
  onBookViewing: (id: string) => void;
}

const CHAPTER_DURATION_MS = 6500;

export function WalkthroughModal({
  property,
  onClose,
  onBookViewing,
}: WalkthroughModalProps) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [preferTour, setPreferTour] = useState(false);
  const [brokenSlides, setBrokenSlides] = useState<Record<string, boolean>>({});

  const chapters = useMemo(() => {
    if (!property) return [];
    const intro = {
      src: property.hero.image,
      alt: property.name,
      caption: 'Exterior Arrival',
      narration: property.tagline,
    };
    const rest = property.gallery.filter((g) => g.src !== property.hero.image);
    return [intro, ...rest];
  }, [property]);

  const videoInfo = useMemo(
    () => parseWalkthroughVideo(property?.walkthroughVideoUrl),
    [property?.walkthroughVideoUrl]
  );

  const showingNativeVideo = videoInfo.kind !== 'none' && !preferTour;

  // Reset state whenever a new property opens
  useEffect(() => {
    if (!property) return;
    setChapter(0);
    setPlaying(true);
    setProgress(0);
    setPreferTour(false);
    setBrokenSlides({});
  }, [property]);

  const goNext = useCallback(() => {
    setChapter((c) => (chapters.length ? (c + 1) % chapters.length : 0));
    setProgress(0);
  }, [chapters.length]);

  const goPrev = useCallback(() => {
    setChapter((c) => (chapters.length ? (c - 1 + chapters.length) % chapters.length : 0));
    setProgress(0);
  }, [chapters.length]);

  // Body scroll lock & keyboard shortcuts
  useEffect(() => {
    if (!property) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!showingNativeVideo) {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === ' ') {
          e.preventDefault();
          setPlaying((p) => !p);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [property, onClose, showingNativeVideo, goNext, goPrev]);

  // Smooth auto-advance timer for the guided walkthrough tour
  useEffect(() => {
    if (!property || showingNativeVideo || !playing || chapters.length <= 1) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const stepMs = 80;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / CHAPTER_DURATION_MS) * 100;
        if (next >= 100) {
          setChapter((c) => (c + 1) % chapters.length);
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [property, showingNativeVideo, playing, chapters.length]);

  if (!property) return null;

  const current = chapters[chapter] ?? chapters[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${property.name} walkthrough`}
      className="fixed inset-0 z-[70] flex flex-col bg-ink text-bone animate-[lightbox-in_220ms_cubic-bezier(0.32,0.72,0,1)_forwards]"
    >
      {/* Top Cinema Header */}
      <div className="relative z-20 flex items-center justify-between gap-4 border-b border-bone/15 bg-ink/90 px-5 py-4 backdrop-blur-md lg:px-10">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-accent-light">
            <Video size={14} className="shrink-0" />
            <span className="truncate">
              {showingNativeVideo ? 'Video Walkthrough' : 'Guided Walkthrough'}
            </span>
          </div>
          <h2 className="mt-0.5 truncate font-display text-2xl font-light text-bone sm:text-3xl">
            {property.name}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {videoInfo.kind !== 'none' && (
            <button
              type="button"
              onClick={() => setPreferTour((v) => !v)}
              className="hidden whitespace-nowrap border border-bone/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-bone/85 transition-colors hover:border-accent-light hover:text-accent-light sm:inline-flex"
            >
              {preferTour ? 'Watch Video' : 'Room Tour'}
            </button>
          )}
          <button
            type="button"
            onClick={() => onBookViewing(property.id)}
            className="hidden whitespace-nowrap bg-bone px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-accent-light sm:inline-flex"
          >
            Book a Viewing
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-bone/20 text-bone/85 transition-colors hover:border-accent-light hover:text-accent-light"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      {/* Main Theatre Stage */}
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {showingNativeVideo ? (
          <div className="flex flex-1 flex-col items-center justify-center bg-ink-800 p-4 lg:p-10">
            <div className="aspect-video w-full max-w-6xl overflow-hidden border border-bone/15 bg-black shadow-2xl">
              {videoInfo.kind === 'direct' ? (
                <video
                  src={videoInfo.src}
                  controls
                  autoPlay
                  playsInline
                  poster={property.hero.image}
                  className="h-full w-full object-contain"
                >
                  Your browser does not support video playback.
                </video>
              ) : (
                <iframe
                  src={videoInfo.embedUrl}
                  title={`${property.name} video walkthrough`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
            <div className="mt-6 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-bone/80">
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-accent-light" />
                <span>{property.fullAddress}</span>
              </div>
              <span className="font-display text-2xl font-light text-accent-light tabular-nums">
                {formatNaira(property.price)} {property.priceSuffix}
              </span>
            </div>
          </div>
        ) : (
          <>
            {/* Animated Guided Camera Stage */}
            <div className="relative flex-1 overflow-hidden bg-ink-800">
              {chapters.map((slide, idx) => {
                const isActive = idx === chapter;
                const isBroken = Boolean(brokenSlides[slide.src]);
                const panClass =
                  idx % 2 === 0 ? 'scale-110 -translate-x-2' : 'scale-110 translate-x-2';

                return (
                  <div
                    key={`${slide.src}-${idx}`}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-lux ${
                      isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
                    }`}
                  >
                    {isBroken ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink-800 text-bone/70">
                        <Home size={42} strokeWidth={1.2} className="text-accent-light" />
                        <span className="text-sm uppercase tracking-[0.2em]">{slide.caption}</span>
                      </div>
                    ) : (
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        onError={() =>
                          setBrokenSlides((prev) => ({ ...prev, [slide.src]: true }))
                        }
                        className={`h-full w-full object-cover transition-transform duration-[6500ms] ease-out ${
                          isActive && playing ? panClass : 'scale-100 translate-x-0'
                        }`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/35" />
                  </div>
                );
              })}

              {/* Prev / Next arrows */}
              {chapters.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous room"
                    className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/25 bg-ink/55 text-bone backdrop-blur-sm transition-colors hover:border-accent-light hover:text-accent-light sm:left-6"
                  >
                    <ChevronLeft size={26} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next room"
                    className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/25 bg-ink/55 text-bone backdrop-blur-sm transition-colors hover:border-accent-light hover:text-accent-light sm:right-6"
                  >
                    <ChevronRight size={26} />
                  </button>
                </>
              )}

              {/* Room Narrative Overlay */}
              {current && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-6 pb-8 lg:px-10 lg:pb-10">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent-light tabular-nums">
                      Chapter 0{chapter + 1} / 0{chapters.length} · {current.caption}
                    </p>
                    <p className="mt-3 font-display text-2xl font-light leading-snug text-bone sm:text-4xl">
                      {current.narration}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.2em] text-bone/80 tabular-nums">
                      <span>{property.location}</span>
                      <span aria-hidden="true" className="text-accent-light">·</span>
                      <span>{formatNaira(property.price)} {property.priceSuffix}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Playback Timeline & Chapter Scrubber */}
            <div className="relative z-20 border-t border-bone/15 bg-ink px-5 py-4 lg:px-10">
              {/* Chapter Progress Segments */}
              <div className="mb-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(chapters.length, 1)}, minmax(0, 1fr))` }}>
                {chapters.map((c, idx) => {
                  const pct = idx < chapter ? 100 : idx === chapter ? progress : 0;
                  return (
                    <button
                      key={`${c.caption}-${idx}`}
                      type="button"
                      onClick={() => {
                        setChapter(idx);
                        setProgress(0);
                      }}
                      aria-label={`Jump to ${c.caption}`}
                      className="group flex flex-col gap-1.5 text-left"
                    >
                      <span className="block h-0.5 w-full overflow-hidden bg-bone/20">
                        <span
                          className="block h-full bg-accent-light transition-[width] duration-75 ease-linear"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span
                        className={`hidden truncate text-[0.68rem] uppercase tracking-[0.16em] transition-colors md:block ${
                          idx === chapter
                            ? 'text-accent-light'
                            : 'text-bone/55 group-hover:text-bone/85'
                        }`}
                      >
                        0{idx + 1}. {c.caption}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
                    className="inline-flex h-10 items-center gap-2 border border-bone/30 px-4 text-xs font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:border-accent-light hover:text-accent-light"
                  >
                    {playing ? <Pause size={14} /> : <Play size={14} />}
                    <span>{playing ? 'Pause' : 'Play'}</span>
                  </button>
                  <span className="text-xs text-bone/65 tabular-nums">
                    {property.bedrooms} Bed · {property.bathrooms} Bath · {property.areaSqm} sqm
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookViewing(property.id)}
                  className="bg-bone px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-accent-light sm:hidden"
                >
                  Book a Viewing
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
