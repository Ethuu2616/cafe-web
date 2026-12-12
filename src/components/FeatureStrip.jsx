import { Coffee, UtensilsCrossed, Armchair, Wifi } from 'lucide-react';
import { FEATURES } from '../data/content';

const ICON_MAP = { Coffee, UtensilsCrossed, Armchair, Wifi };

export default function FeatureStrip() {
  return (
    <div className="bg-white rounded-[12px] shadow-lift">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-beige">
        {FEATURES.map((f, i) => {
          const Icon = ICON_MAP[f.icon];
          return (
            <div
              key={f.id}
              className={`flex items-start gap-3 px-5 py-5 ${i >= 2 ? 'border-t md:border-t-0 border-beige' : ''}`}
            >
              <div className="flex-shrink-0 mt-0.5">
                <Icon size={24} strokeWidth={1.5} className="text-caramel" />
              </div>
              <div>
                <p className="font-sans font-semibold text-ink uppercase leading-tight" style={{ fontSize: '11.5px', letterSpacing: '0.8px' }}>
                  {f.title}
                </p>
                <p className="font-sans text-muted mt-1.5 leading-snug" style={{ fontSize: '12px' }}>
                  {f.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
