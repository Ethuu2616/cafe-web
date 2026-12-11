import { useState, useEffect, useCallback } from 'react';
import { Search, ArrowRight, ShoppingCart, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import SearchOverlay from './SearchOverlay';
import BrandLogo from './BrandLogo';

export default function Navbar({ cartCount }) {
  const [activeLink, setActiveLink] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);

    // Update active link on scroll
    const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.getBoundingClientRect().top <= 120) {
        setActiveLink(`#${sections[i]}`);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 bg-cream font-poppins transition-shadow duration-300 ${
          scrolled ? 'shadow-soft' : 'border-b border-border'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo — badge + live text, eagerly loaded */}
            {/* Desktop: 52px badge | Tablet: 48px | Mobile: 44px, no tagline */}
            <div className="flex-shrink-0">
              {/* Desktop lg+ */}
              <div className="hidden lg:block">
                <BrandLogo
                  size={52}
                  onClick={() => handleNavClick('#home')}
                />
              </div>
              {/* Tablet md–lg */}
              <div className="hidden md:block lg:hidden">
                <BrandLogo
                  size={48}
                  onClick={() => handleNavClick('#home')}
                />
              </div>
              {/* Mobile */}
              <div className="block md:hidden">
                <BrandLogo
                  size={44}
                  hideTagline
                  onClick={() => handleNavClick('#home')}
                />
              </div>
            </div>

            {/* Desktop nav links */}
            <ul className="hidden lg:flex items-center gap-1" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-4 py-2 text-base font-medium transition-colors duration-200 rounded-full
                      ${activeLink === link.href
                        ? 'text-caramel font-semibold'
                        : 'text-body hover:text-caramel'
                      }`}
                    aria-current={activeLink === link.href ? 'page' : undefined}
                  >
                    {link.label}
                    {activeLink === link.href && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-caramel rounded-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-body hover:text-caramel hover:border-caramel transition-colors"
                aria-label="Open search"
              >
                <Search size={16} />
              </button>

              {/* Cart (desktop) */}
              <button
                className="hidden lg:flex relative w-9 h-9 rounded-full border border-border items-center justify-center text-body hover:text-caramel hover:border-caramel transition-colors"
                aria-label={`Cart, ${cartCount} items`}
              >
                <ShoppingCart size={16} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-caramel text-white text-[9px] flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Order Online */}
              <button className="hidden lg:flex btn-primary text-sm py-2.5 px-5">
                Order Online
                <ArrowRight size={14} />
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-9 h-9 rounded-full border border-border flex items-center justify-center text-body"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-cream border-t border-border px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors
                  ${activeLink === link.href ? 'bg-caramel/10 text-caramel font-semibold' : 'text-body hover:bg-caramel/5'}`}
              >
                {link.label}
              </button>
            ))}
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
                className="btn-outline flex-1 justify-center py-2.5 text-sm"
              >
                <Search size={14} /> Search
              </button>
              <button className="btn-primary flex-1 justify-center py-2.5 text-sm">
                Order Online <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </nav>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
