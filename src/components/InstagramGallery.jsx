import { ArrowRight, Instagram } from 'lucide-react';
import { GALLERY } from '../data/content';

export default function InstagramGallery() {
  return (
    <section className="py-16 bg-cream" aria-label="Instagram Gallery">
      <div className="max-w-container mx-auto px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-ink" style={{ fontSize: 'clamp(20px, 2.5vw, 26px)' }}>
            Follow Us @inquib.cafe
          </h2>
          <a
            href="#"
            className="flex items-center gap-1.5 font-sans text-muted hover:text-caramel transition-colors"
            style={{ fontSize: '14px' }}
          >
            View All <ArrowRight size={15} strokeWidth={1.5} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {GALLERY.map(g => (
            <div
              key={g.id}
              className="relative overflow-hidden rounded-[10px] group cursor-pointer"
              style={{ aspectRatio: '1 / 1' }}
            >
              <img
                src={g.image}
                alt={g.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 group-hover:bg-espresso/40 transition-colors duration-300">
                <Instagram
                  size={28}
                  strokeWidth={1.5}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
