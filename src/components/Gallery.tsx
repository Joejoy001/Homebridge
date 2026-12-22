import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Home, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

const spanClasses: Record<string, string> = {
  wide: 'md:col-span-2',
  normal: 'md:col-span-1',
};

export function Gallery() {
  const { activeProperty: property } = usePortfolio();
  const images = property.gallery;
  const [active, setActive] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActive(null);
  }, [property.id]);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, next, prev]);

  return (
    <section id="gallery" className="bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-accent-light">
              Inside {property.name}
            </span>
            <h2 className="mt-4 font-display text-4xl font-light text-bone sm:text-5xl">
              Teak, stone, and quiet light.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone/75 sm:text-right">
            Select any photograph to view full-screen. Use the arrows or your keyboard to move from
            courtyard to suite.
          </p>
        </Reveal>

        <div className="grid auto-rows-[280px] grid-cols-1 gap-5 sm:auto-rows-[320px] md:auto-rows-[380px] md:grid-cols-3 lg:auto-rows-[420px]">
          {images.map((img, i) => {
            const isBroken = Boolean(failed[img.src]);
            return (
              <Reveal
                key={img.src}
                delay={(i % 2) * 90}
                className={`group relative overflow-hidden bg-ink-800 ${spanClasses[img.span ?? 'normal']}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View ${img.caption} full-screen`}
                  className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center"
                >
                  {isBroken ? (
                    <div className="flex flex-col items-center gap-3 px-6 text-center text-bone/70">
                      <Home size={28} strokeWidth={1.25} className="text-accent-light" />
                      <span className="text-xs uppercase tracking-[0.2em]">{img.caption}</span>
                    </div>
                  ) : (
                    <img
                      src={img.src}
                      alt={img.alt}
                      onError={() => setFailed((f) => ({ ...f, [img.src]: true }))}
                      className="h-full w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent transition-opacity duration-300 group-hover:from-ink/85" />
                  <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-left">
                    <span className="font-display text-2xl font-light text-bone sm:text-[1.65rem]">
                      {img.caption}
                    </span>
                    <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-accent-light tabular-nums">
                      0{i + 1}
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 px-4 backdrop-blur-sm opacity-0 animate-[lightbox-in_220ms_cubic-bezier(0.32,0.72,0,1)_forwards]"
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center text-bone/80 transition-colors hover:text-accent-light"
            aria-label="Close gallery viewer"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 flex h-11 w-11 items-center justify-center text-bone/80 transition-colors hover:text-accent-light sm:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft size={36} />
          </button>
          <figure
            className="max-h-[84vh] max-w-5xl scale-[0.97] opacity-0 animate-[figure-in_220ms_cubic-bezier(0.32,0.72,0,1)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {failed[images[active].src] ? (
              <div className="flex h-[50vh] w-[70vw] max-w-2xl flex-col items-center justify-center gap-4 border border-bone/15 bg-ink-800 text-bone/75">
                <Home size={40} strokeWidth={1.25} className="text-accent-light" />
                <p className="text-sm uppercase tracking-[0.2em]">{images[active].caption}</p>
              </div>
            ) : (
              <img
                src={images[active].src}
                alt={images[active].alt}
                onError={() => setFailed((f) => ({ ...f, [images[active].src]: true }))}
                className="max-h-[78vh] w-full object-contain"
              />
            )}
            <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.22em] text-bone/80 tabular-nums">
              {images[active].caption} · {active + 1} / {images.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 flex h-11 w-11 items-center justify-center text-bone/80 transition-colors hover:text-accent-light sm:right-8"
            aria-label="Next image"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
}
