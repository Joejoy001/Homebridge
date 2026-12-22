import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export function Overview() {
  const { activeProperty: property } = usePortfolio();
  return (
    <section id="overview" className="bg-bone">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 divide-x divide-y divide-ink/10 border-y border-ink/10 md:grid-cols-4 md:divide-y-0">
          {property.stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 75}
              className="flex flex-col items-center gap-3 px-4 py-10 text-center"
            >
              <stat.icon size={24} strokeWidth={1.25} className="text-accent" />
              <span className="font-display text-4xl font-light text-ink tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-stone-500">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
              {property.neighborhood ? `${property.neighborhood}, ${property.city}` : property.city}
            </span>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight text-ink sm:text-5xl">
              Crafted for calm in the heart of {property.city}.
            </h2>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            {property.description.map((para, i) => (
              <Reveal
                key={i}
                delay={i * 100}
                as="p"
                className="mb-6 text-lg leading-relaxed text-stone-600"
              >
                {para}
              </Reveal>
            ))}

            <Reveal
              delay={180}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-ink/10 pt-8 text-sm text-ink/85"
            >
              {property.highlights.map((h, idx) => (
                <span key={h} className="inline-flex items-center gap-4">
                  <span>{h}</span>
                  {idx < property.highlights.length - 1 && (
                    <span aria-hidden="true" className="text-accent">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
