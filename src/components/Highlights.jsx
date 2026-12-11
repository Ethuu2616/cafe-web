import { Coffee, Users, Leaf, Sofa } from 'lucide-react';
import { useFadeUp } from '../hooks/useFadeUp';

const ITEMS = [
  {
    icon: Coffee,
    title: 'Premium Beans',
    subtitle: 'Sourced Globally',
  },
  {
    icon: Users,
    title: 'Expert',
    subtitle: 'Baristas',
  },
  {
    icon: Leaf,
    title: 'Fresh & Quality',
    subtitle: 'Ingredients',
  },
  {
    icon: Sofa,
    title: 'A Space to',
    subtitle: 'Relax & Connect',
  },
];

export default function Highlights() {
  const ref = useFadeUp();

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8" aria-label="Our highlights">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className="fade-up relative bg-espresso rounded-4xl px-6 py-8 sm:py-10 overflow-hidden"
        >
          {/* Decorative coffee beans left edge */}
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
            <svg width="80" height="120" viewBox="0 0 80 120" fill="none">
              <ellipse cx="20" cy="30" rx="14" ry="20" fill="#8B4A25" opacity="0.6" transform="rotate(-30 20 30)" />
              <line x1="20" y1="12" x2="20" y2="48" stroke="#6B3620" strokeWidth="1.5" opacity="0.8" />
              <ellipse cx="50" cy="70" rx="14" ry="20" fill="#8B4A25" opacity="0.5" transform="rotate(20 50 70)" />
              <line x1="50" y1="52" x2="50" y2="88" stroke="#6B3620" strokeWidth="1.5" opacity="0.8" />
              <ellipse cx="25" cy="100" rx="12" ry="16" fill="#A0562B" opacity="0.4" transform="rotate(-10 25 100)" />
              {/* Leaf */}
              <path d="M55 20 C65 15 75 25 70 35 C60 40 50 30 55 20Z" fill="#6B4A28" opacity="0.5" />
              <path d="M55 20 L70 35" stroke="#5A3820" strokeWidth="1" opacity="0.6" />
            </svg>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {ITEMS.map((item, i) => (
              <div key={item.title} className="relative flex flex-col sm:flex-row items-center gap-3 text-white text-center sm:text-left">
                {/* Divider */}
                {i > 0 && (
                  <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/20" aria-hidden="true" />
                )}
                <div className="lg:pl-6 flex flex-col sm:flex-row items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-caramel/30 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-blush" />
                  </div>
                  <div>
                    <div className="text-base font-poppins font-semibold text-white/90 leading-tight">{item.title}</div>
                    <div className="text-base font-poppins font-semibold text-white/90 leading-tight">{item.subtitle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
