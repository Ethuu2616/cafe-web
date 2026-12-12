import { Leaf, CircleDot, Star, Heart } from 'lucide-react';
import { VALUES } from '../data/content';

const ICON_MAP = { Leaf, CircleDot, Star, Heart };

export default function ValuesStrip() {
  return (
    <section className="py-8 bg-cream" aria-label="Our Values">
      <div className="max-w-container mx-auto px-6">
        <div className="bg-beige rounded-[12px] px-8 py-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {VALUES.map(v => {
              const Icon = ICON_MAP[v.icon];
              return (
                <div key={v.id} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cream flex items-center justify-center">
                    <Icon size={22} strokeWidth={1.5} className="text-caramel" />
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-ink uppercase leading-tight" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>
                      {v.title}
                    </p>
                    <p className="font-sans text-muted mt-1" style={{ fontSize: '12.5px' }}>{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
