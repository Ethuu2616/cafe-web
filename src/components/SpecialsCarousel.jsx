import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/content';
import ProductCard from './ProductCard';

export default function SpecialsCarousel() {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const w = card ? card.offsetWidth + 16 : 200;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <section id="menu" className="py-16 bg-cream" aria-label="Our Specials">
      <div className="max-w-container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="font-script text-caramel" style={{ fontSize: '22px' }}>
            — Our Specials —
          </p>
          <h2 className="font-serif text-ink mt-2" style={{ fontSize: 'clamp(28px, 3.5vw, 38px)' }}>
            Handcrafted with{' '}
            <em className="font-script not-italic text-caramel">love</em>
            , Just for you ☕
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Prev arrow */}
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous products"
            className="absolute left-[-48px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-muted/40 bg-white flex items-center justify-center text-ink hover:border-caramel hover:text-caramel transition-colors z-10 hidden lg:flex"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* Scroll row */}
          <div
            ref={rowRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {PRODUCTS.map(p => (
              <div
                key={p.id}
                data-card
                className="snap-start flex-shrink-0 w-[calc((100%-80px)/6)]"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>

          {/* Next arrow */}
          <button
            onClick={() => scroll(1)}
            aria-label="Next products"
            className="absolute right-[-48px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-muted/40 bg-white flex items-center justify-center text-ink hover:border-caramel hover:text-caramel transition-colors z-10 hidden lg:flex"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 991px) {
          #menu [data-card] { width: calc((100% - 32px) / 3) !important; }
        }
        @media (max-width: 479px) {
          #menu [data-card] { width: calc((100% - 16px) / 2) !important; }
        }
      `}</style>
    </section>
  );
}
