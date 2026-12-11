import { useState, useCallback } from 'react';
import { Plus, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { BESTSELLERS, TESTIMONIALS } from '../data/siteData';
import { useFadeUp } from '../hooks/useFadeUp';

function BestsellerCard({ item, onAdd }) {
  return (
    <div className="group bg-card-white rounded-2xl overflow-hidden shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300" role="article" aria-label={item.name}>
      <div className="overflow-hidden h-44">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3.5">
        <span className="text-base font-poppins font-semibold text-espresso">{item.name}</span>
        <button
          onClick={() => onAdd(item)}
          className="w-8 h-8 rounded-full bg-caramel-btn text-white flex items-center justify-center hover:brightness-90 hover:scale-105 transition-all"
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} aria-hidden="true" />
      ))}
    </div>
  );
}

function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), []);
  const next = useCallback(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), []);

  const t = TESTIMONIALS[current];

  return (
    <div className="bg-card-white rounded-3xl shadow-soft p-6 sm:p-8" role="region" aria-label="Guest testimonials" aria-live="polite">
      {/* Stars */}
      <StarRating rating={t.rating} />

      {/* Quote */}
      <blockquote className="mt-4 text-base sm:text-lg text-body leading-relaxed font-poppins italic">
        "{t.quote}"
      </blockquote>

      {/* Guest info + nav */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-3">
          <img
            src={t.image}
            alt={t.name}
            loading="lazy"
            className="w-12 h-12 rounded-full object-cover border-2 border-border"
          />
          <div>
            <div className="text-base font-poppins font-semibold text-espresso">{t.name}</div>
            <div className="text-sm text-body/60">Verified Guest</div>
          </div>
        </div>

        {/* Arrow nav */}
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-body hover:text-caramel hover:border-caramel transition-colors"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            onClick={next}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-body hover:text-caramel hover:border-caramel transition-colors"
            aria-label="Next testimonial"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-4" role="tablist" aria-label="Testimonial navigation">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? 'w-5 h-2 bg-caramel' : 'w-2 h-2 bg-caramel/30'
            }`}
            role="tab"
            aria-selected={i === current}
            aria-label={`Testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function BestsellersAndReviews({ onAddToCart }) {
  const ref = useFadeUp();

  return (
    <section className="py-14 bg-cream-gradient" aria-label="Bestsellers and guest reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-up grid lg:grid-cols-2 gap-10">

          {/* Bestsellers */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="font-playfair font-bold text-3xl text-espresso">Bestsellers</h2>
                <div className="h-0.5 w-10 bg-caramel rounded-full" aria-hidden="true" />
              </div>
              <button className="text-base font-poppins font-semibold text-caramel flex items-center gap-1 hover:gap-2 transition-all">
                View All <ArrowRight size={15} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {BESTSELLERS.map((item) => (
                <BestsellerCard key={item.id} item={item} onAdd={onAddToCart} />
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-playfair font-bold text-3xl text-espresso">What Our Guests Say</h2>
              <div className="h-0.5 w-10 bg-caramel rounded-full" aria-hidden="true" />
            </div>
            <TestimonialsCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
