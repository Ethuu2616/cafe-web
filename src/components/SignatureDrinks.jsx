import { ArrowRight } from 'lucide-react';
import { SIGNATURE_DRINKS } from '../data/siteData';
import { useFadeUp } from '../hooks/useFadeUp';

function DrinkCard({ drink, onAdd }) {
  return (
    <div
      className="group flex-shrink-0 w-48 sm:w-auto bg-card-white rounded-2xl overflow-hidden shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      role="article"
      aria-label={drink.name}
    >
      <div className="overflow-hidden h-44 sm:h-40">
        <img
          src={drink.image}
          alt={drink.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      {/* Name bar */}
      <div className="flex items-center justify-between px-3 py-3 bg-card-white">
        <span className="text-sm sm:text-base font-poppins font-semibold text-espresso leading-tight pr-2">
          {drink.name}
        </span>
        <button
          onClick={() => onAdd(drink)}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-caramel-btn text-white flex items-center justify-center hover:brightness-90 hover:scale-105 transition-all"
          aria-label={`Add ${drink.name} to cart`}
        >
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default function SignatureDrinks({ onAddToCart }) {
  const ref = useFadeUp();

  return (
    <section id="menu" className="py-14 bg-cream-gradient" aria-label="Signature drinks">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-up">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-espresso">
                Our Signature Drinks
              </h2>
              <div className="hidden sm:block h-0.5 w-16 bg-caramel rounded-full" aria-hidden="true" />
            </div>
            <button className="text-base font-poppins font-semibold text-caramel flex items-center gap-1 hover:gap-2 transition-all">
              View Full Menu <ArrowRight size={15} />
            </button>
          </div>

          {/* Cards — horizontal scroll on mobile, 5-col grid on desktop */}
          <div className="flex gap-4 overflow-x-auto pb-4 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {SIGNATURE_DRINKS.map((drink) => (
              <DrinkCard key={drink.id} drink={drink} onAdd={onAddToCart} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
