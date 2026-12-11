/**
 * BrandLogo — single source of truth for the Inquib badge + text lockup.
 *
 * Props:
 *   size        — badge height in px (default 52). Width is always auto (1:1).
 *   hideTagline — hide "PREMIUM COFFEE SHOP" line (used on mobile)
 *   onClick     — optional click handler
 *
 * To swap the badge: replace src/assets/logo.svg (or logo.png).
 * If you switch to a transparent PNG, remove the `mixBlendMode: 'multiply'`
 * style from the <img> tag.
 */
import logoSrc from '../assets/logo.svg';

export default function BrandLogo({ size = 52, hideTagline = false, onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Inquib home"
      className="flex items-center gap-3 flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-lg"
    >
      {/* Badge image — multiply blend removes white background on cream */}
      <img
        src={logoSrc}
        alt="Inquib logo"
        width={size}
        height={size}
        fetchpriority="high"
        decoding="sync"
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
          mixBlendMode: 'multiply', // ← remove this line when using a transparent PNG
        }}
      />

      {/* Live text lockup — stays sharp at any resolution */}
      <div className="leading-none select-none">
        <div
          className="font-playfair italic text-caramel leading-tight"
          style={{ fontSize: '11px' }}
        >
          The
        </div>
        <div
          className="font-playfair font-bold text-espresso leading-none tracking-tight"
          style={{ fontSize: size >= 52 ? '20px' : size >= 48 ? '18px' : '17px' }}
        >
          Inquib
        </div>
        {!hideTagline && (
          <div
            className="font-poppins font-semibold uppercase text-caramel leading-tight"
            style={{ fontSize: '7.5px', letterSpacing: '0.25em' }}
          >
            Premium Coffee Shop
          </div>
        )}
      </div>
    </a>
  );
}
