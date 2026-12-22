import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { formatNaira } from '../config/property';
import { usePortfolio } from '../context/PortfolioContext';
import { parseWalkthroughVideo } from '../utils/video';

const SLIDE_DURATION_MS = 6000;

export function Hero() {
  const { activeProperty: property, openWalkthrough } = usePortfolio();
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const slides = useMemo(() => {
    const intro = {
      src: property.hero.image,
      alt: `${property.name} — ${property.location}`,
      caption: 'Exterior',
      narration: property.tagline,
    };
    const rest = property.gallery.filter((g) => g.src !== property.hero.image);
    return [intro, ...rest];
  }, [property]);

  const hasCustomVideo = useMemo(
    () => parseWalkthroughVideo(property.walkthroughVideoUrl).kind !== 'none',
    [property.walkthroughVideoUrl]
  );

  // Reset slideshow cleanly whenever the active residence changes
  useEffect(() => {
    setSlideIndex(0);
    setProgress(0);
    setFailed({});
  }, [property.id]);

  // Automated continuous room-to-room walkthrough inside the hero
  useEffect(() => {
    if (slides.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tickMs = 80;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tickMs / SLIDE_DURATION_MS) * 100;
        if (next >= 100) {
          setSlideIndex((idx) => (idx + 1) % slides.length);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [slides.length, property.id]);

  const current = slides[slideIndex] ?? slides[0];

  return (
    <section
      id="top"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-ink"
    >
      {/* Background Photography Layers — Always Visible & Crisp */}
      <div className="absolute inset-0 overflow-hidden bg-ink-800">
        {slides.map((slide, idx) => {
          const isActive = idx === slideIndex;
          const isBroken = Boolean(failed[slide.src]);
          if (isBroken) return null;

          return (
            <div
              key={`${property.id}-${idx}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                onError={() =>
                  setFailed((prev) => ({ ...prev, [slide.src]: true }))
                }
                className={`block h-full w-full object-cover object-center ${
                  isActive ? 'animate-kenburns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Balanced Architectural Scrims — Keeps Photos Vivid While Preserving Text Contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/35" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pb-8 pt-28 lg:px-10 lg:pb-10">
        <div className="mt-auto max-w-3xl">
          <div className="mb-5 flex items-center gap-3 overflow-hidden">
            <span className="h-px w-12 bg-accent-light" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-bone/95">
              {property.agency} · {property.status}
            </span>
          </div>

          <h1 className="font-display text-[3.1rem] font-light leading-[0.98] text-bone sm:text-7xl lg:text-[5.5rem]">
            {property.name}
          </h1>

          <p
            key={`${property.id}-${slideIndex}`}
            className="mt-5 max-w-xl font-display text-xl font-light italic leading-relaxed text-bone/95 sm:text-2xl"
          >
            {current?.narration ?? property.tagline}
          </p>

          <div className="mt-7 flex items-center gap-2 text-bone/90">
            <MapPin size={16} className="shrink-0 text-accent-light" />
            <span className="text-sm uppercase tracking-[0.2em]">{property.location}</span>
          </div>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <a
              href="#enquire"
              className="group relative inline-flex items-center overflow-hidden bg-bone px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-transform duration-150 ease-lux active:scale-[0.97]"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                Book a Viewing
              </span>
              <span className="absolute inset-0 z-0 -translate-x-full bg-accent-light transition-transform duration-300 ease-lux group-hover:translate-x-0" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center border border-bone/60 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:border-accent-light hover:text-accent-light"
            >
              Explore Other Residences
            </a>

            <div className="text-bone tabular-nums sm:ml-2">
              <span className="font-display text-3xl font-light">
                {formatNaira(property.price)}
              </span>
              <span className="ml-1.5 text-sm text-bone/85">{property.priceSuffix}</span>
            </div>
          </div>
        </div>

        {/* Minimal Hairline Progress Rail — No Truncated Room Labels */}
        <div className="mt-10 space-y-4">
          <div
            className="grid gap-2.5"
            style={{
              gridTemplateColumns: `repeat(${Math.max(slides.length, 1)}, minmax(0, 1fr))`,
            }}
          >
            {slides.map((s, idx) => {
              const pct = idx < slideIndex ? 100 : idx === slideIndex ? progress : 0;
              return (
                <button
                  key={`${s.caption}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSlideIndex(idx);
                    setProgress(0);
                  }}
                  aria-label={`View slide ${idx + 1}: ${s.caption}`}
                  className="py-2 text-left"
                >
                  <span className="block h-[2px] w-full overflow-hidden bg-bone/30">
                    <span
                      className="block h-full bg-accent-light transition-[width] duration-75 ease-linear"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-bone/85">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
              <span>{property.bedrooms} Bedrooms</span>
              <span aria-hidden="true" className="text-accent-light">·</span>
              <span>{property.areaSqm.toLocaleString('en-NG')} sqm</span>
              <span aria-hidden="true" className="text-accent-light">·</span>
              <span>{property.city}, Nigeria</span>
              {hasCustomVideo && (
                <>
                  <span aria-hidden="true" className="text-accent-light">·</span>
                  <button
                    type="button"
                    onClick={() => openWalkthrough(property.id)}
                    className="underline decoration-accent-light/70 underline-offset-4 transition-colors hover:text-accent-light"
                  >
                    Full Film
                  </button>
                </>
              )}
            </div>
            <a
              href="#portfolio"
              className="hidden items-center gap-2.5 text-bone/90 transition-colors hover:text-accent-light sm:inline-flex"
            >
              <span>Discover Portfolio</span>
              <ArrowDown size={15} className="animate-bounce motion-reduce:animate-none" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
