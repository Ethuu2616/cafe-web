import { Clock, Coffee, CalendarDays, ArrowRight } from 'lucide-react';
import { HOURS, ABOUT_IMAGE, BOOKING_IMAGE } from '../data/content';

export default function AboutHoursRow() {
  return (
    <section id="about" className="py-16 bg-cream" aria-label="About and Hours">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ alignItems: 'stretch' }}>

          {/* ── Col 1: Café photo ───────────────────────────────────── */}
          <div className="relative" style={{ minHeight: '300px' }}>
            <div className="rounded-[12px] overflow-hidden h-full" style={{ minHeight: '300px' }}>
              <img
                src={ABOUT_IMAGE}
                alt="Warm café interior with wooden tables and pendant lights"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Round quality badge — overlaps bottom-left */}
            <div
              className="absolute bg-white rounded-full shadow-lift flex flex-col items-center justify-center text-center z-10"
              style={{ width: '110px', height: '110px', bottom: '-18px', left: '-10px' }}
            >
              <Coffee size={22} strokeWidth={1.5} className="text-caramel mb-1" />
              <p className="font-sans font-bold text-ink uppercase leading-tight px-3" style={{ fontSize: '10px' }}>
                PREMIUM<br />QUALITY BEANS
              </p>
            </div>
          </div>

          {/* ── Col 2: About text ───────────────────────────────────── */}
          <div id="about-text" className="bg-beige rounded-[12px] p-8 flex flex-col justify-center">
            <p className="font-script text-caramel" style={{ fontSize: '18px' }}>
              — About Us —
            </p>
            <h2 className="font-serif text-ink mt-3 leading-[1.15]" style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}>
              More than just coffee.{' '}
              <span className="block">
                It's an <span className="text-caramel">experience.</span>
              </span>
            </h2>
            <p className="font-sans text-muted mt-4 leading-relaxed" style={{ fontSize: '14px' }}>
              At Inquib, we believe coffee brings people together. Our cozy space, friendly faces, and carefully crafted menu create the perfect place to relax and enjoy.
            </p>
            <button
              className="mt-6 self-start flex items-center gap-2 bg-espresso text-cream font-sans font-semibold uppercase rounded-[6px] hover:opacity-90 active:scale-95 transition-all"
              style={{ fontSize: '12px', letterSpacing: '1px', padding: '12px 20px' }}
            >
              Learn More About Us <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>

          {/* ── Col 3: Hours + booking card ─────────────────────────── */}
          <div className="bg-espresso text-cream rounded-[12px] p-6 flex flex-col" style={{ minHeight: '300px' }}>
            <div className="flex items-center gap-2 mb-5">
              <Clock size={18} strokeWidth={1.5} className="text-caramel" />
              <h2 className="font-serif text-cream" style={{ fontSize: '20px' }}>Opening Hours</h2>
            </div>

            <div className="flex flex-col gap-3">
              {HOURS.map(h => (
                <div key={h.days} className="flex items-center justify-between">
                  <span className="font-sans text-cream/80" style={{ fontSize: '14px' }}>{h.days}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans text-cream/80" style={{ fontSize: '14px' }}>{h.time}</span>
                    <Coffee size={12} strokeWidth={1.5} className="text-caramel" />
                  </div>
                </div>
              ))}
            </div>

            {/* Booking sub-card */}
            <div
              className="relative rounded-[10px] p-5 mt-auto overflow-visible"
              style={{ background: '#B08A5B', marginTop: '24px' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <CalendarDays size={16} strokeWidth={1.5} className="text-cream" />
                <h3 className="font-serif text-cream" style={{ fontSize: '18px' }}>Book Your Table</h3>
              </div>
              <p className="font-sans text-cream/80 leading-relaxed" style={{ fontSize: '13px', maxWidth: '60%' }}>
                Reserve your table and enjoy a special experience with us.
              </p>
              <button
                id="reservation"
                className="mt-4 flex items-center gap-1.5 border border-cream text-cream font-sans font-semibold uppercase rounded-[6px] hover:bg-cream hover:text-caramel transition-colors"
                style={{ fontSize: '11px', letterSpacing: '1px', padding: '10px 16px' }}
              >
                Reserve Now <ArrowRight size={13} strokeWidth={1.5} />
              </button>

              {/* Circle latte photo — overflows right + bottom */}
              <div
                className="absolute overflow-hidden rounded-full border-2 border-cream/40"
                style={{ width: '110px', height: '110px', right: '-14px', bottom: '-14px' }}
              >
                <img
                  src={BOOKING_IMAGE}
                  alt="Latte art cup"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
