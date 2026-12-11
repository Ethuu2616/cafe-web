import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-espresso/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div className="w-full max-w-2xl bg-card-white rounded-3xl shadow-card-hover p-6 animate-[fadeIn_0.2s_ease]">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-playfair text-xl font-semibold text-espresso flex-1">Search</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-body hover:text-caramel transition-colors" aria-label="Close search">
            <X size={16} />
          </button>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for drinks, food, or info…"
            className="w-full pl-11 pr-4 py-3.5 rounded-full border border-border bg-cream text-body text-sm font-poppins focus:outline-none focus:border-caramel focus:ring-2 focus:ring-caramel/20"
          />
        </div>
        <p className="text-xs text-body/50 mt-3 text-center">Press Esc to close</p>
      </div>
    </div>
  );
}
