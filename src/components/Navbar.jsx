import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState('#home');
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-cream transition-shadow duration-300 ${
        scrolled ? 'shadow-soft' : 'border-b border-beige'
      }`}
      style={{ height: '80px' }}
    >
      <div className="max-w-container mx-auto px-6 h-full flex items-center justify-between gap-6">

        {/* ── Logo ───────────────────────────────────────────────────── */}
        <a
          href="#home"
          onClick={e => { e.preventDefault(); go('#home'); }}
          aria-label="Inquib — go to homepage"
          className="flex items-center gap-3 flex-shrink-0 group"
        >
          {/* Logo badge image */}
          <img
            src="/logo.svg"
            alt="Inquib logo"
            width="48"
            height="48"
            style={{
              width: '48px',
              height: '48px',
              objectFit: 'contain',
              display: 'block',
              flexShrink: 0,
              mixBlendMode: 'multiply', /* removes white bg on cream navbar */
            }}
          />

          {/* Text */}
          <div className="leading-none select-none">
            <div
              style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                fontSize: '22px',
                color: '#2B211B',
                lineHeight: 1,
                letterSpacing: '1px',
              }}
            >
              Inquib
            </div>
            <div
              className="font-sans text-muted uppercase leading-none mt-1"
              style={{ fontSize: '8.5px', letterSpacing: '2.5px' }}
            >
              Coffee &amp; Eatery
            </div>
          </div>
        </a>

        {/* ── Desktop nav links ──────────────────────────────────────── */}
        <nav className="hidden lg:flex items-center gap-9 flex-1 justify-center" aria-label="Main navigation">
          {NAV_LINKS.map(link => {
            const isActive = active === link.href;
            return (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className="relative font-sans font-medium text-ink hover:text-caramel transition-colors duration-200"
                style={{ fontSize: '13px', letterSpacing: '0.5px', paddingBottom: '4px' }}
              >
                {link.label}
                {/* Active underline */}
                {isActive && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 bg-espresso rounded-full"
                    style={{ bottom: '-10px', width: '16px', height: '2px' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Right: Order Online + hamburger ───────────────────────── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => go('#menu')}
            className="hidden lg:flex items-center gap-2 bg-espresso text-cream font-sans font-semibold uppercase rounded-full hover:opacity-90 active:scale-95 transition-all"
            style={{ fontSize: '12px', letterSpacing: '1px', padding: '12px 22px' }}
          >
            <ShoppingBag size={15} strokeWidth={1.5} />
            Order Online
          </button>

          <button
            onClick={() => setOpen(o => !o)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-[6px] border border-beige text-ink hover:border-caramel transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open
              ? <X    size={18} strokeWidth={1.5} />
              : <Menu size={18} strokeWidth={1.5} />
            }
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ───────────────────────────────────────── */}
      {open && (
        <div className="lg:hidden bg-cream border-t border-beige px-6 py-4 flex flex-col gap-1 shadow-soft">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className={`text-left px-3 py-3 rounded-[6px] font-sans font-medium transition-colors ${
                active === link.href
                  ? 'bg-beige text-ink font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
              style={{ fontSize: '14px' }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => go('#menu')}
            className="mt-3 flex items-center justify-center gap-2 bg-espresso text-cream font-sans font-semibold uppercase rounded-full"
            style={{ fontSize: '12px', letterSpacing: '1px', padding: '12px 22px' }}
          >
            <ShoppingBag size={15} strokeWidth={1.5} /> Order Online
          </button>
        </div>
      )}
    </header>
  );
}
