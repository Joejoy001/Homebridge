import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const links = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Overview', href: '#overview' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Enquire', href: '#enquire' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-lux ${
        solid
          ? 'bg-bone/95 backdrop-blur-md shadow-[0_1px_0_rgb(var(--ink)/0.1)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10"
      >
        <a href="#top" aria-label="HOME BRIDGE Home" className="shrink-0 whitespace-nowrap">
          <BrandLogo tone={solid ? 'dark' : 'light'} size="sm" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative shrink-0 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                solid ? 'text-ink/75 hover:text-ink' : 'text-bone/85 hover:text-bone'
              }`}
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-200 ease-lux group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href="#enquire"
            className={`shrink-0 whitespace-nowrap border px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
              solid
                ? 'border-ink bg-ink text-bone hover:bg-ink-700'
                : 'border-bone/70 text-bone hover:bg-bone hover:text-ink'
            }`}
          >
            Book a Viewing
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className={`flex h-11 w-11 shrink-0 items-center justify-center lg:hidden ${
            solid ? 'text-ink' : 'text-bone'
          }`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-ink/10 bg-bone lg:hidden ${
          open ? 'max-h-[420px]' : 'max-h-0'
        } transition-all duration-300 ease-lux`}
      >
        <div className="flex flex-col px-6 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/10 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-ink/85 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="mt-4 bg-ink py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:bg-ink-700"
          >
            Book a Viewing
          </a>
        </div>
      </div>
    </header>
  );
}
