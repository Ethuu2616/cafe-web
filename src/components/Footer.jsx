import { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaXTwitter, FaPinterestP } from 'react-icons/fa6';
import { FOOTER_QUICK_LINKS, FOOTER_MENU_ITEMS, CONTACT_INFO, NAV_LINKS } from '../data/content';

export default function Footer() {
  const [email,     setEmail]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const go = (label) => {
    const link = NAV_LINKS.find(l => l.label.toLowerCase().includes(label.toLowerCase()));
    if (link) document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-espresso text-cream font-sans" style={{ paddingTop: '56px', paddingBottom: '24px' }}>
      <div className="max-w-container mx-auto px-6">

        <div
          className="grid gap-8"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}
        >
          {/* Col 1 — Logo */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Inquib logo"
                width="52"
                height="52"
                style={{
                  width: '52px',
                  height: '52px',
                  objectFit: 'contain',
                  display: 'block',
                  flexShrink: 0,
                }}
              />
              <div className="leading-none">
                <div style={{ fontFamily: "'Cinzel Decorative', serif", fontWeight: 700, fontSize: '18px', color: '#F8F3EC', lineHeight: 1, letterSpacing: '1px' }}>Inquib</div>
                <div className="font-sans text-cream/50 uppercase leading-none mt-1" style={{ fontSize: '8.5px', letterSpacing: '2px' }}>
                  Coffee & Eatery
                </div>
              </div>
            </div>
            <p className="text-cream/70 mt-4 leading-relaxed" style={{ fontSize: '14px', maxWidth: '200px' }}>
              Good coffee, great food, better together.
            </p>
            <div className="flex gap-2.5 mt-5">
              {[
                { Icon: FaFacebookF,  label: 'Facebook'  },
                { Icon: FaInstagram,  label: 'Instagram' },
                { Icon: FaXTwitter,   label: 'X Twitter' },
                { Icon: FaPinterestP, label: 'Pinterest' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-cream/25 flex items-center justify-center text-cream/70 hover:border-caramel hover:text-caramel transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="font-serif text-cream mb-4" style={{ fontSize: '18px' }}>Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_QUICK_LINKS.map(l => (
                <li key={l}>
                  <button
                    onClick={() => go(l)}
                    className="text-cream/70 hover:text-caramel transition-colors text-left"
                    style={{ fontSize: '14px' }}
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Our Menu */}
          <div>
            <h3 className="font-serif text-cream mb-4" style={{ fontSize: '18px' }}>Our Menu</h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_MENU_ITEMS.map(l => (
                <li key={l}>
                  <a href="#menu" className="text-cream/70 hover:text-caramel transition-colors" style={{ fontSize: '14px' }}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="font-serif text-cream mb-4" style={{ fontSize: '18px' }}>Contact Us</h3>
            <ul className="flex flex-col gap-3.5">
              <li className="flex items-start gap-2 text-cream/70" style={{ fontSize: '14px' }}>
                <MapPin size={15} strokeWidth={1.5} className="text-caramel flex-shrink-0 mt-0.5" />
                {CONTACT_INFO.address}
              </li>
              <li className="flex items-center gap-2 text-cream/70" style={{ fontSize: '14px' }}>
                <Phone size={15} strokeWidth={1.5} className="text-caramel flex-shrink-0" />
                {CONTACT_INFO.phone}
              </li>
              <li className="flex items-center gap-2 text-cream/70" style={{ fontSize: '14px' }}>
                <Mail size={15} strokeWidth={1.5} className="text-caramel flex-shrink-0" />
                {CONTACT_INFO.email}
              </li>
            </ul>
          </div>

          {/* Col 5 — Newsletter */}
          <div>
            <h3 className="font-serif text-cream mb-2" style={{ fontSize: '18px' }}>Newsletter</h3>
            <p className="text-cream/70 mb-4 leading-relaxed" style={{ fontSize: '14px' }}>
              Subscribe to get special offers and updates.
            </p>
            {submitted ? (
              <p className="text-caramel font-medium" style={{ fontSize: '14px' }}>Thanks for subscribing! ☕</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex" noValidate>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  aria-label="Email for newsletter"
                  className="flex-1 h-11 bg-white/10 border border-cream/20 rounded-l-md px-3 text-cream placeholder-cream/40 focus:outline-none focus:border-caramel"
                  style={{ fontSize: '14px' }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="h-11 w-11 bg-caramel rounded-r-md flex items-center justify-center hover:opacity-90 transition-opacity flex-shrink-0"
                >
                  <Send size={15} strokeWidth={1.5} className="text-white" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-cream/15 flex items-center justify-center gap-2">
          <img src="/logo.svg" alt="" aria-hidden="true" width="18" height="18"
            style={{ width: '18px', height: '18px', objectFit: 'contain', opacity: 0.4 }} />
          <p className="text-cream/50 text-center" style={{ fontSize: '13px' }}>
            © 2026 Inquib Coffee &amp; Eatery. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
