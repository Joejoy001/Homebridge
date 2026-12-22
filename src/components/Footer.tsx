import { usePortfolio } from '../context/PortfolioContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { activeProperty: property } = usePortfolio();
  return (
    <footer className="bg-ink-800 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#top" aria-label="Back to top">
            <BrandLogo tone="light" size="lg" />
          </a>
          <p className="max-w-md text-sm leading-relaxed text-bone/70">
            {property.fullAddress}
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-bone/70"
          >
            <a href="#portfolio" className="transition-colors duration-200 hover:text-accent-light">
              Portfolio
            </a>
            <a href="#overview" className="transition-colors duration-200 hover:text-accent-light">
              Overview
            </a>
            <a href="#gallery" className="transition-colors duration-200 hover:text-accent-light">
              Gallery
            </a>
            <a href="#amenities" className="transition-colors duration-200 hover:text-accent-light">
              Amenities
            </a>
            <a href="#calculator" className="transition-colors duration-200 hover:text-accent-light">
              Calculator
            </a>
            <a href="#enquire" className="transition-colors duration-200 hover:text-accent-light">
              Enquire
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-bone/15 pt-8 text-xs text-bone/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {property.agency}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <p>Private Client Representation · {property.agent.license}</p>
            {onOpenAdmin && (
              <>
                <span aria-hidden="true" className="text-bone/30">·</span>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-bone/55 underline-offset-4 transition-colors hover:text-accent-light hover:underline"
                >
                  Owner Portal
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
