import React from 'react';
import { Mail, Phone, MapPin, Award, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Footer({ setActiveTab, onOpenBooking, showToast }) {
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      showToast('Welcome to the VIP Club! You are now subscribed for private invitations.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#0d0d0d] border-t border-[#D4AF37]/20 pt-16 pb-12 overflow-hidden text-[#e5e2e1]">
      {/* Glow background accent */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.4)] bg-black shrink-0">
                <img src="/logo.png" alt="Hotel Party Zone Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl font-bold text-[#D4AF37] tracking-[0.15em]">
                HOTEL PARTY ZONE
              </span>
            </div>

            <p className="text-sm text-[#c4c7c7] leading-relaxed max-w-md">
              Where heritage luxury seamlessly converges with high-octane celebration. 
              Offering high-profile penthouses, Michelin-caliber dining, and world-class banquet halls designed for unforgettable moments.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-[#1c1b1b] border border-white/10 flex items-center justify-center text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-[#1c1b1b] border border-white/10 flex items-center justify-center text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a href="#twitter" aria-label="Twitter" className="w-9 h-9 rounded-full bg-[#1c1b1b] border border-white/10 flex items-center justify-center text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-lg text-white border-b border-[#D4AF37]/30 pb-2 inline-block">
              Experiences
            </h4>
            <ul className="space-y-2.5 text-sm text-[#c4c7c7] font-label">
              <li>
                <button onClick={() => setActiveTab('rooms')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  The Aurelian Penthouse
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('rooms')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Royal Celebration Villas
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dining')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Golden Tomahawk & Fine Dining
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dining')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Artisanal Cocktail Lounge
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('banquets')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  Imperial Grand Ballroom
                </button>
              </li>
            </ul>
          </div>

          {/* VIP Services */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-lg text-white border-b border-[#D4AF37]/30 pb-2 inline-block">
              VIP Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#c4c7c7] font-label">
              <li><button onClick={() => onOpenBooking()} className="hover:text-[#D4AF37] transition-colors cursor-pointer">24/7 Butler Service</button></li>
              <li><button onClick={() => onOpenBooking()} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Helipad Transfers</button></li>
              <li><button onClick={() => onOpenBooking()} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Private DJ & Sound Engineering</button></li>
              <li><button onClick={() => onOpenBooking()} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Chauffeur & Valet Security</button></li>
              <li><button onClick={() => setActiveTab('banquets')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Bespoke Wedding Concierge</button></li>
            </ul>
          </div>

          {/* VIP Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-lg text-white border-b border-[#D4AF37]/30 pb-2 inline-block">
              VIP Privileges
            </h4>
            <p className="text-xs text-[#c4c7c7] leading-relaxed">
              Subscribe to receive confidential invitations to private gala events and unlisted penthouse offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-[#D4AF37] hover:bg-[#B8860B] text-[#141313] rounded-md transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c4c7c7]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-white/90">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>5-Star Ultra Luxury Resort</span>
            </span>
            <span className="flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Verified VIP Sanctum</span>
            </span>
          </div>

          <p>© {new Date().getFullYear()} Hotel Party Zone. All Rights Reserved. Crafted with Opulence.</p>
        </div>
      </div>
    </footer>
  );
}
