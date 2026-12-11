import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, MapPin, Coffee, Utensils, Laptop, Heart } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { useFadeUp } from '../hooks/useFadeUp';

const SLIDES = [
  {
    image: IMAGES.heroCappuccino,
    alt: 'Cappuccino with latte art in a speckled ceramic cup on a saucer with a chocolate chip cookie and scattered coffee beans',
  },
  {
    image: IMAGES.heroSlide2,
    alt: 'Cozy café interior with warm lighting',
  },
  {
    image: IMAGES.heroSlide3,
    alt: 'Barista preparing specialty coffee',
  },
];

const FEATURES = [
  { icon: Coffee,   label: 'Specialty\nCoffee'  },
  { icon: Utensils, label: 'Fresh\nFood'         },
  { icon: Laptop,   label: 'Work\nFriendly'      },
  { icon: Heart,    label: 'Cozy\nAmbience'      },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const textRef = useFadeUp();

  const nextSlide = useCallback(() => setSlide(s => (s + 1) % SLIDES.length), []);

  useEffect(() => {
    const t = setInterval(nextSlide, 5000);
    return () => clearInterval(t);
  }, [nextSlide]);

  return (
    /*
     * Full-width cream band — same as every other section background.
     * No max-width here so the band spans the viewport.
     */
    <section id="home" aria-label="Hero" className="bg-[#FBF3EA] overflow-hidden">

      {/*
       * Shared container — identical to Navbar and all section containers:
       * max-w-7xl  mx-auto  px-4 sm:px-6 lg:px-8
       * This aligns the left edge of the text with the logo and section headings.
       * position:relative so the absolutely-positioned image is clipped here.
       */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">

        {/*
         * Row: text column (normal flow) + image (absolutely positioned).
         * Height is fixed so the absolute image has a known container.
         * Mobile: auto height, stacked column.
         * Tablet md: 460px.
         * Desktop lg+: 560px.
         */}
        <div className="
          relative
          flex flex-col
          md:flex-row md:items-center
          md:h-[460px]
          lg:h-[560px]
        ">

          {/* ── TEXT COLUMN ──────────────────────────────────────────────────
              flex-shrink-0 + explicit width on md+ so the absolute image
              can never push or squeeze this column.
              Width is 42% of the container on desktop — matches the 58% image.
          ─────────────────────────────────────────────────────────────────── */}
          <div
            className="
              relative z-10 py-10
              md:py-0 md:flex-shrink-0
              flex items-center
            "
            style={{ width: undefined }}
          >
            {/* On md+ cap the text block so it stays in the left 42% */}
            <div
              ref={textRef}
              className="fade-up flex flex-col gap-5 w-full"
              style={{
                maxWidth: 'min(100%, 480px)',
              }}
            >

              {/* Eyebrow */}
              <p
                className="font-poppins font-medium uppercase text-caramel"
                style={{ fontSize: '12px', letterSpacing: '0.25em' }}
              >
                Premium Coffee Experience
              </p>

              {/* H1: 64px desktop → 52px 1024px → 38px mobile via clamp */}
              <h1
                className="font-playfair font-bold text-espresso"
                style={{ lineHeight: 1.08 }}
              >
                <span className="block" style={{ fontSize: 'clamp(38px, 4.5vw, 64px)' }}>
                  More Than
                </span>
                <span className="block" style={{ fontSize: 'clamp(38px, 4.5vw, 64px)' }}>
                  Just{' '}
                  <em className="not-italic italic text-caramel relative inline-block">
                    Coffee
                    {/* Leaf swash */}
                    <svg
                      className="absolute text-caramel opacity-75"
                      style={{ width: '22px', height: '22px', right: '-26px', top: '-2px' }}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 5-8 5a1 1 0 0 0 3 0z" />
                    </svg>
                  </em>
                </span>
              </h1>

              {/* Paragraph */}
              <p
                className="text-body font-poppins"
                style={{ fontSize: 'clamp(15px, 1.2vw, 17px)', lineHeight: 1.7, maxWidth: '420px' }}
              >
                Artisan coffee, fresh bites, and a cozy ambience — your perfect
                place to relax, work, and connect.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <button
                  className="btn-primary"
                  style={{ fontSize: '15px', fontWeight: 600, padding: '14px 28px', gap: '12px' }}
                >
                  Order Online <ArrowRight size={15} />
                </button>
                <button
                  className="btn-outline"
                  style={{ fontSize: '15px', fontWeight: 600, padding: '14px 28px', gap: '12px' }}
                >
                  <MapPin size={15} /> Find a Café
                </button>
              </div>

              {/* Feature icons */}
              <div className="flex flex-wrap" style={{ gap: '28px', paddingTop: '4px' }}>
                {FEATURES.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center"
                    style={{ gap: '8px', minWidth: '52px' }}
                  >
                    <div
                      className="rounded-full bg-caramel/10 flex items-center justify-center flex-shrink-0"
                      style={{ width: '34px', height: '34px' }}
                    >
                      <Icon size={16} className="text-caramel" />
                    </div>
                    <span
                      className="font-poppins font-medium text-body whitespace-pre-line"
                      style={{ fontSize: '13px', lineHeight: 1.3 }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* ── MOBILE IMAGE (static, below text) ──────────────────────────── */}
          <div
            className="relative w-full overflow-hidden md:hidden flex-shrink-0"
            style={{ height: '280px', borderRadius: '32px 32px 0 0' }}
          >
            <SlideImages slide={slide} />
            {/* top-to-bottom fade for mobile */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{ background: 'linear-gradient(to bottom, #FBF3EA 0%, transparent 30%)' }}
            />
            <SlideDots slide={slide} setSlide={setSlide} />
          </div>

          {/* ── DESKTOP / TABLET IMAGE (absolutely positioned) ──────────────
              right:0 means it ends on the SAME right edge as the container's
              padding boundary — aligning with the navbar's "Order Online" button
              and the drink cards.
              width: 58% of the container. height: 100% of the fixed-height row.
              overflow:hidden clips the rounded left edge cleanly.
          ─────────────────────────────────────────────────────────────────── */}
          <div
            className="hidden md:block absolute top-0 right-0 h-full overflow-hidden"
            style={{
              width: '58%',
              borderRadius: '160px 0 0 160px',
            }}
          >
            <SlideImages slide={slide} />

            {/* Cream → transparent gradient across the left 22% — no gray */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(to right, #FBF3EA 0%, #FBF3EAd0 6%, #FBF3EA66 14%, transparent 22%)',
              }}
            />

            <SlideDots slide={slide} setSlide={setSlide} />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ── Shared sub-components ───────────────────────────────────────────── */

function SlideImages({ slide }) {
  return (
    <>
      {SLIDES.map((s, i) => (
        <img
          key={i}
          src={s.image}
          alt={s.alt}
          loading={i === 0 ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full transition-opacity duration-1000"
          style={{
            objectFit: 'cover',
            objectPosition: '60% 55%',
            opacity: i === slide ? 1 : 0,
          }}
        />
      ))}
    </>
  );
}

function SlideDots({ slide, setSlide }) {
  return (
    <div
      className="absolute flex gap-2"
      style={{ bottom: '20px', right: '20px' }}
      role="tablist"
      aria-label="Hero slides"
    >
      {SLIDES.map((_, i) => (
        <button
          key={i}
          onClick={() => setSlide(i)}
          role="tab"
          aria-selected={i === slide}
          aria-label={`Slide ${i + 1}`}
          className="rounded-full transition-all duration-300"
          style={{
            width:      i === slide ? '20px' : '10px',
            height:     '10px',
            background: i === slide ? '#8B4A25' : 'rgba(255,255,255,0.65)',
            border:     'none',
            cursor:     'pointer',
            padding:    0,
          }}
        />
      ))}
    </div>
  );
}
