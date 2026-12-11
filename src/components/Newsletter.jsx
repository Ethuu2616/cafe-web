import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { useFadeUp } from '../hooks/useFadeUp';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const ref = useFadeUp();

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8" aria-label="Newsletter signup">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className="fade-up relative bg-espresso rounded-4xl px-6 sm:px-10 lg:px-14 py-10 overflow-hidden"
        >
          {/* Newsletter latte image — right edge decoration */}
          <div className="absolute right-0 bottom-0 w-48 sm:w-64 h-full pointer-events-none" aria-hidden="true">
            <img
              src={IMAGES.newsletterLatte}
              alt=""
              loading="lazy"
              className="absolute bottom-0 right-0 w-full h-auto object-cover opacity-30 sm:opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/60 to-transparent" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-[auto_1px_1fr] gap-8 items-center">
            {/* Heading */}
            <div className="max-w-xs">
              <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-white leading-tight">
                Stay in the{' '}
                <em className="italic text-blush not-italic font-playfair">Inquib Loop!</em>
              </h2>
            </div>

            {/* Thin vertical divider */}
            <div className="hidden lg:block h-16 bg-white/20 rounded-full" aria-hidden="true" />

            {/* Form area */}
            <div>
              <p className="text-white/70 text-base font-poppins mb-5 max-w-sm">
                Subscribe for special offers, new menu launches, and café events.
              </p>

              {submitted ? (
                <div className="flex items-center gap-3 text-white bg-caramel/30 rounded-2xl px-5 py-4 max-w-sm">
                  <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                  <span className="text-sm font-poppins font-medium">You're subscribed! Welcome to the loop ☕</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="max-w-sm" noValidate>
                  <div className="relative flex items-center bg-white/10 border border-white/20 rounded-full pr-1.5">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(''); }}
                      placeholder="Enter your email address"
                      className="flex-1 bg-transparent text-white text-base placeholder-white/40 font-poppins py-3.5 pl-5 pr-2 focus:outline-none rounded-full"
                      aria-label="Email address for newsletter"
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      required
                    />
                    <button
                      type="submit"
                      className="w-10 h-10 rounded-full bg-caramel-btn text-white flex items-center justify-center hover:brightness-90 hover:scale-105 transition-all flex-shrink-0"
                      aria-label="Subscribe to newsletter"
                    >
                      <Send size={15} />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="text-red-400 text-xs mt-2 pl-4" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
