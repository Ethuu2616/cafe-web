import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FOOTER_QUICK_LINKS } from '../data/siteData';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const year = 2026;

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-cream border-t border-border pt-12 pb-6" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Logo + about */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <BrandLogo size={80} />
            </div>
            <p className="text-xs text-body/70 leading-relaxed max-w-[220px]">
              Artisan coffee, fresh bites, and a cozy ambience — your perfect place to relax, work, and connect.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-poppins font-semibold text-espresso uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-body/70 hover:text-caramel transition-colors font-poppins"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-poppins font-semibold text-espresso uppercase tracking-wider mb-4">Contact</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm text-body/70">
                <MapPin size={14} className="text-caramel mt-0.5 flex-shrink-0" />
                123 Brew Street, Maple City, CA
              </li>
              <li className="flex items-center gap-2 text-sm text-body/70">
                <Phone size={14} className="text-caramel flex-shrink-0" />
                +1 (415) 987-6543
              </li>
              <li className="flex items-center gap-2 text-sm text-body/70">
                <Mail size={14} className="text-caramel flex-shrink-0" />
                hello@inquib.com
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-poppins font-semibold text-espresso uppercase tracking-wider mb-4">Follow Us</h3>
            <div className="flex gap-3">
              {[
                { label: 'Instagram', icon: FaInstagram, href: '#' },
                { label: 'Facebook', icon: FaFacebookF, href: '#' },
                { label: 'TikTok', icon: FaTiktok, href: '#' },
                { label: 'YouTube', icon: FaYoutube, href: '#' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-body hover:text-white hover:bg-caramel hover:border-caramel transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-body/50 font-poppins">
            © {year} Inquib. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
