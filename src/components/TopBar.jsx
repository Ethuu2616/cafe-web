import { MapPin, Clock, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6';

export default function TopBar() {
  return (
    <div className="bg-espresso text-cream font-sans" style={{ height: '36px' }}>
      <div className="max-w-container mx-auto px-6 h-full flex items-center justify-between">

        {/* Left — address */}
        <div className="hidden md:flex items-center gap-1.5 text-[12px] opacity-80">
          <MapPin size={13} strokeWidth={1.5} />
          <span>123 Brew Street, Maple City, CA</span>
        </div>

        {/* Center — hours */}
        <div className="hidden md:flex items-center gap-1.5 text-[12px] opacity-80">
          <Clock size={13} strokeWidth={1.5} />
          <span>Mon – Sun: 7:00 AM – 10:00 PM</span>
        </div>

        {/* Right — phone + socials */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[12px] opacity-80">
            <Phone size={13} strokeWidth={1.5} />
            <span>+1 (415) 987-6543</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook"  className="opacity-70 hover:opacity-100 transition-opacity"><FaFacebookF size={13} /></a>
            <a href="#" aria-label="Instagram" className="opacity-70 hover:opacity-100 transition-opacity"><FaInstagram size={13} /></a>
            <a href="#" aria-label="X (Twitter)" className="opacity-70 hover:opacity-100 transition-opacity"><FaXTwitter size={13} /></a>
          </div>
        </div>

      </div>
    </div>
  );
}
