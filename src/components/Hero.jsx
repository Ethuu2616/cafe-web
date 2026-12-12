import { ShoppingBag, CalendarDays } from 'lucide-react';
import { HERO } from '../data/content';
import FeatureStrip from './FeatureStrip';

export default function Hero() {
  return (
    <section id="home" aria-label="Hero" className="bg-cream">

      {/*
       * ── POSITIONING PARENT ────────────────────────────────────────
       * maxWidth:1200px + margin:auto + padding:24px each side.
       * This is IDENTICAL to every other section's container.
       * position:relative makes THIS the anchor for the image,
       * so right:0 on the image stops at THIS div's right edge —
       * the same column as the last product card, about row, etc.
       * ─────────────────────────────────────────────────────────── */}
      <div
        id="hero-container"
        style={{
          position: 'relative',
          maxWidth: '1200px',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >

        {/* ── ROW ─────────────────────────────────────────────────── */}
        <div
          id="hero-row"
          style={{
            position: 'relative',
            minHeight: '520px',
            display: 'flex',
            alignItems: 'center',
          }}
        >

          {/* ── IMAGE ─────────────────────────────────────────────────
              Absolutely positioned inside the 1200px container.
              right:0  → container's right edge, NOT the viewport edge.
              top/bottom:0 → fills the full row height.
              width:64% → right 64% of the 1200px container.
              mask fades only the left 28% so the cup stays sharp.
          ────────────────────────────────────────────────────────── */}
          <div
            id="hero-img"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '64%',
              overflow: 'hidden',
              borderRadius: '16px',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 28%)',
              maskImage:       'linear-gradient(to right, transparent 0%, #000 28%)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1800&q=90"
              alt="Cappuccino with latte art on a saucer on a wooden table with plants and warm café interior"
              fetchpriority="high"
              loading="eager"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '60% center',
                display: 'block',
              }}
            />
          </div>

          {/* ── TEXT ──────────────────────────────────────────────────
              z-index:2 → above the image.
              maxWidth:460px → stays in the left ~38%.
          ────────────────────────────────────────────────────────── */}
          <div
            id="hero-text"
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: '460px',
              paddingTop: '64px',
              paddingBottom: '80px',
            }}
          >
            <p className="font-script text-caramel" style={{ fontSize: '22px', marginBottom: '14px' }}>
              {HERO.script} <span style={{ color: '#e53e3e', fontSize: '18px' }}>♥</span>
            </p>

            <h1 className="font-serif text-ink" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)', lineHeight: 1.08, marginBottom: '18px' }}>
              <span style={{ display: 'block' }}>{HERO.h1Line1}</span>
              <span style={{ display: 'block' }}>
                {HERO.h1Line2a}
                <em className="text-caramel" style={{ fontStyle: 'italic' }}>{HERO.h1Line2b}</em>
                {HERO.h1Line2c}
              </span>
            </h1>

            <p className="font-sans text-muted" style={{ fontSize: '15px', lineHeight: 1.7, maxWidth: '360px', marginBottom: '28px' }}>
              {HERO.para}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button
                onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-sans font-semibold hover:opacity-90 transition-opacity"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  background: '#1E140E', color: '#F8F3EC',
                  fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
                  padding: '13px 22px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                }}
              >
                <ShoppingBag size={16} strokeWidth={1.5} />
                {HERO.btn1}
              </button>

              <button
                onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-sans font-semibold hover:bg-espresso hover:text-cream transition-colors"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  background: 'transparent', color: '#1E140E',
                  fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
                  padding: '12px 22px', borderRadius: '6px', border: '1.5px solid #1E140E', cursor: 'pointer',
                }}
              >
                <CalendarDays size={16} strokeWidth={1.5} />
                {HERO.btn2}
              </button>
            </div>
          </div>

        </div>{/* end #hero-row */}

        {/* ── FEATURE STRIP ─────────────────────────────────────────
            Normal flow, full container width.
            Negative marginTop overlaps the image's bottom edge.
            zIndex:10 → above the image.
        ────────────────────────────────────────────────────────── */}
        <div id="hero-strip" style={{ position: 'relative', zIndex: 10, marginTop: '-52px' }}>
          <FeatureStrip />
        </div>

        <div style={{ height: '32px' }} />

      </div>{/* end #hero-container */}

      {/* ── RESPONSIVE ─────────────────────────────────────────────── */}
      <style>{`
        @media (max-width: 1024px) {
          #hero-row { min-height: 460px !important; }
          #hero-img { width: 60% !important; }
        }
        @media (max-width: 768px) {
          #hero-row {
            min-height: unset !important;
            display: block !important;
          }
          #hero-img {
            position: static !important;
            display: block !important;
            width: 100% !important;
            height: 260px !important;
            border-radius: 12px !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          #hero-text {
            max-width: 100% !important;
            padding-top: 28px !important;
            padding-bottom: 24px !important;
          }
          #hero-strip { margin-top: 16px !important; }
        }
      `}</style>
    </section>
  );
}
