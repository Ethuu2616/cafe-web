import { Plus } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-[12px] shadow-soft overflow-hidden flex flex-col h-full hover:-translate-y-1 hover:shadow-lift transition-all duration-200">
      {/* Square image */}
      <div className="aspect-square overflow-hidden bg-beige">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=70';
          }}
        />
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <p className="font-sans font-semibold text-ink leading-tight" style={{ fontSize: '15px' }}>
          {product.name}
        </p>
        <p className="font-sans text-muted mt-1.5 leading-snug flex-1" style={{ fontSize: '13px', minHeight: '34px' }}>
          {product.desc}
        </p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-beige">
          <span className="font-sans font-bold text-ink" style={{ fontSize: '15px' }}>
            {product.price}
          </span>
          <button
            aria-label={`Add ${product.name} to cart`}
            className="w-7 h-7 rounded-full bg-espresso text-cream flex items-center justify-center hover:opacity-80 active:scale-90 transition-all"
          >
            <Plus size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
