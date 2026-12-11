import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { useFadeUp } from '../hooks/useFadeUp';

export default function About() {
  const ref = useFadeUp();

  return (
    <section id="about" className="py-14 bg-cream-gradient" aria-label="About us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="fade-up bg-card-white rounded-4xl shadow-soft overflow-hidden grid lg:grid-cols-2 gap-0"
        >
          {/* Left — photo */}
          <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden">
            <img
              src={IMAGES.cafeInterior}
              alt="Modern Inquib café interior with wooden slat ceiling, plants, and a glowing cup sign"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card-white/10 pointer-events-none" aria-hidden="true" />
          </div>

          {/* Right — content */}
          <div className="relative p-8 sm:p-10 lg:p-14 flex flex-col justify-center overflow-hidden">
            {/* Decorative leaf illustration */}
            <svg
              className="absolute -right-6 top-1/2 -translate-y-1/2 w-40 h-40 text-caramel/8 pointer-events-none"
              viewBox="0 0 200 200"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M100 20 C140 20, 180 60, 180 100 C180 140, 140 180, 100 180 C100 180, 60 140, 20 100 C60 60, 100 20, 100 20Z M100 40 L160 100 L100 160 L40 100 Z" />
              <path d="M100 20 C120 60, 120 140, 100 180" strokeWidth="3" stroke="currentColor" fill="none" />
              <path d="M60 60 C80 80, 100 80, 120 60" strokeWidth="2" stroke="currentColor" fill="none" />
              <path d="M50 100 C70 120, 100 120, 130 100" strokeWidth="2" stroke="currentColor" fill="none" />
              <path d="M60 140 C80 120, 100 120, 120 140" strokeWidth="2" stroke="currentColor" fill="none" />
            </svg>

            <span className="eyebrow mb-3">Inquib</span>
            <h2 className="font-playfair font-bold text-4xl sm:text-5xl text-espresso leading-tight mb-5">
              A Modern Café for Coffee Lovers
            </h2>
            <p className="text-body text-base sm:text-lg leading-relaxed mb-7 max-w-md">
              Blending premium coffee, delicious food, and a warm, stylish space for every coffee moment.
            </p>
            <div>
              <button className="btn-primary inline-flex">
                Our Story <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
