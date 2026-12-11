import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa';

export default function TopBar() {
  return (
    <div className="bg-espresso text-white text-xs font-poppins py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
        {/* Left — contact info */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1 opacity-90">
            <MapPin size={12} className="text-blush flex-shrink-0" />
            123 Brew Street, Maple City, CA
          </span>
          <span className="hidden sm:flex items-center gap-1 opacity-90">
            <Phone size={12} className="text-blush flex-shrink-0" />
            +1 (415) 987-6543
          </span>
          <span className="hidden md:flex items-center gap-1 opacity-90">
            <Mail size={12} className="text-blush flex-shrink-0" />
            hello@inquib.com
          </span>
        </div>

        {/* Right — social links */}
        <div className="flex items-center gap-3">
          <span className="opacity-70 hidden sm:block">Follow Us:</span>
          <a href="#" aria-label="Instagram" className="opacity-80 hover:opacity-100 hover:text-blush transition-colors">
            <FaInstagram size={13} />
          </a>
          <a href="#" aria-label="Facebook" className="opacity-80 hover:opacity-100 hover:text-blush transition-colors">
            <FaFacebookF size={13} />
          </a>
          <a href="#" aria-label="TikTok" className="opacity-80 hover:opacity-100 hover:text-blush transition-colors">
            <FaTiktok size={13} />
          </a>
          <a href="#" aria-label="YouTube" className="opacity-80 hover:opacity-100 hover:text-blush transition-colors">
            <FaYoutube size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
