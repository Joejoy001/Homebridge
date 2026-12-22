import { useState } from 'react';
import { ArrowUpRight, Home, MapPin } from 'lucide-react';
import { formatNaira, type PropertyConfig } from '../config/property';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export function PortfolioSection() {
  const {
    filteredProperties,
    activePropertyId,
    setActivePropertyId,
    availableCities,
    cityFilter,
    setCityFilter,
    cloudError,
  } = usePortfolio();

  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const handleExplore = (prop: PropertyConfig) => {
    setActivePropertyId(prop.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="bg-sand/55 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
              The Portfolio
            </span>
            <h2 className="mt-3 font-display text-4xl font-light text-ink sm:text-5xl">
              Curated Nigerian residences.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600">
              Select any residence to experience its showcase, photography, specifications, and
              annual Naira lease projections.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter residences by city"
            className="flex w-fit items-center border border-ink/15 bg-bone p-1"
          >
            {availableCities.map((city) => {
              const active = city === cityFilter;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`whitespace-nowrap px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    active ? 'bg-ink text-bone' : 'text-stone-600 hover:text-ink'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </Reveal>

        {cloudError && <p className="mt-6 text-xs text-stone-600">{cloudError}</p>}

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProperties.map((item, idx) => {
            const isSelected = item.id === activePropertyId;
            const imgBroken = Boolean(broken[item.id]);

            return (
              <Reveal
                key={item.id}
                delay={(idx % 2) * 80}
                className={`group flex flex-col border bg-bone transition-colors duration-300 ${
                  isSelected ? 'border-accent' : 'border-ink/10 hover:border-ink/25'
                }`}
              >
                {/* Clean Architectural Image Frame — Zero Video Icons */}
                <button
                  type="button"
                  onClick={() => handleExplore(item)}
                  aria-label={`Explore ${item.name}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800 text-left"
                >
                  {imgBroken ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-bone/70">
                      <Home size={32} strokeWidth={1.25} className="text-accent-light" />
                      <span className="text-xs uppercase tracking-[0.2em]">{item.name}</span>
                    </div>
                  ) : (
                    <img
                      src={item.hero.image}
                      alt={item.name}
                      onError={() => setBroken((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-bone/90">
                    <span>{item.city}</span>
                    {isSelected && <span className="text-accent-light">Currently Featured</span>}
                  </span>
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-stone-500">
                    <MapPin size={13} className="shrink-0 text-accent" />
                    <span className="truncate">{item.location}</span>
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-light text-ink">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 line-clamp-2">
                    {item.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/10 pt-5 text-xs uppercase tracking-[0.16em] text-stone-600 tabular-nums">
                    <span>{item.bedrooms} Bed</span>
                    <span aria-hidden="true" className="text-accent">·</span>
                    <span>{item.bathrooms} Bath</span>
                    <span aria-hidden="true" className="text-accent">·</span>
                    <span>{item.areaSqm.toLocaleString('en-NG')} sqm</span>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div className="tabular-nums">
                      <span className="font-display text-2xl font-light text-ink sm:text-[1.7rem]">
                        {formatNaira(item.price)}
                      </span>
                      <span className="ml-1.5 text-xs text-stone-500">{item.priceSuffix}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleExplore(item)}
                      className="inline-flex whitespace-nowrap items-center gap-1.5 bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-bone transition-colors hover:bg-ink-700"
                    >
                      <span>Explore Residence</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
