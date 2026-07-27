import React from 'react';
import { Award, ShieldCheck, ArrowRight, MapPin, Clock, Star, ExternalLink } from 'lucide-react';

export default function Footer({ setActiveTab, onOpenBooking, showToast }) {
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      showToast('Thank you for joining our VIP list! You will receive special offers & updates.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#0d0d0d] border-t border-[#D4AF37]/20 pt-8 sm:pt-16 pb-6 sm:pb-12 overflow-hidden text-[#e5e2e1]">
      {/* Glow background accent */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-10 pb-8 sm:pb-16 border-b border-white/10">

          {/* Brand & Location Col */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.4)] bg-black shrink-0">
                <img src="/logo.png" alt="The Royal Crown Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-serif text-lg sm:text-2xl font-bold text-[#D4AF37] tracking-[0.12em] block">
                  The Royal Crown
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#c4c7c7] font-semibold block">
                  Restaurant & Banquet • Hajipur
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#c4c7c7] leading-relaxed italic font-serif">
              "A culinary jewel nestled in the heart of Hajipur, Bihar."
            </p>

            <div className="space-y-2 text-xs text-[#c4c7c7] font-label pt-1">
              <a
                href="https://maps.app.goo.gl/g9GuQAmGTKtpyp7P8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#D4AF37] transition-colors group cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>1, Lower Dakbungloow Road, Opp. Ghazipur Hajipur Road, Hajipur-844101, Bihar</span>
              </a>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Open Daily: 11:00 AM - 11:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#D4AF37] shrink-0 fill-[#D4AF37]" />
                <span className="text-white font-semibold">4.1★ Rating</span>
                <span className="text-gray-400 text-[11px]">(110+ Google Reviews & 88+ Justdial Reviews)</span>
              </div>
            </div>

            {/* Google Maps Integrated Embed */}
            <div className="pt-2">
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-lg relative h-32 sm:h-36 group">
                <iframe
                  title="The Royal Crown Hajipur Google Map Location"
                  src="https://maps.google.com/maps?q=The%20Royal%20Crown%20Restaurant%20%26%20Banquet%20Hajipur%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://maps.app.goo.gl/g9GuQAmGTKtpyp7P8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-end p-2 text-[11px] font-label font-bold text-[#D4AF37] bg-gradient-to-t from-black/90 via-black/40 to-transparent"
                >
                  <span className="flex items-center gap-1.5 bg-[#141313]/90 px-2.5 py-1 rounded-md border border-[#D4AF37]/40 shadow">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-[#D4AF37]" />
                  </span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://www.instagram.com/theroyalcrownresto/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @theroyalcrownresto"
                className="w-auto h-9 sm:h-10 rounded-full bg-[#1c1b1b] border border-white/10 flex items-center justify-center text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors gap-2 px-3.5 sm:px-4"
              >
                <svg className="w-4 h-4 fill-current text-[#D4AF37]" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span className="text-xs font-label font-medium text-white">@theroyalcrownresto</span>
              </a>
            </div>
          </div>

          {/* Cuisines & Price */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-serif font-bold text-base sm:text-lg text-white border-b border-[#D4AF37]/30 pb-1 sm:pb-2 inline-block">
              Cuisines & Dining
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm text-[#c4c7c7] font-label">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> Chinese Delights</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> Mughlai & North Indian</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> Italian Specialties</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> Kebab & Biryani Specials</li>
              <li className="pt-1 sm:pt-2 text-xs text-[#D4AF37] font-semibold">Avg. Price for two: ₹700</li>
            </ul>
          </div>

          {/* Special Services */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-serif font-bold text-base sm:text-lg text-white border-b border-[#D4AF37]/30 pb-1 sm:pb-2 inline-block">
              Services & Highlights
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm text-[#c4c7c7] font-label">
              <li><button onClick={() => onOpenBooking('table')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Home Delivery</button></li>
              <li><button onClick={() => setActiveTab('dining')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Kids Special Menu</button></li>
              <li><button onClick={() => setActiveTab('dining')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Veg & Vegan Options</button></li>
              <li><button onClick={() => setActiveTab('banquets')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Wedding & Party Banquet Hall</button></li>
              <li><button onClick={() => onOpenBooking('table')} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Table Reservations</button></li>
            </ul>
          </div>

          {/* VIP Newsletter */}
          <div className="space-y-2 sm:space-y-4">
            <h4 className="font-serif font-bold text-base sm:text-lg text-[#FFFFFF] border-b border-[#D4AF37]/30 pb-1 sm:pb-2 inline-block">
              Stay Connected
            </h4>
            <p className="text-xs text-[#c4c7c7] leading-relaxed">
              Subscribe for exclusive dining offers, festive banquet discounts, and chef special announcements in Hajipur.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37]"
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
        <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-[#c4c7c7] text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-6">
            <span className="flex items-center gap-1.5 text-white/90">
              <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>4.1★ Rated Restaurant & Banquet</span>
            </span>
            <span className="flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Hajipur, Bihar</span>
            </span>
          </div>

          <p className="text-gray-400">© {new Date().getFullYear()} The Royal Crown Restaurant & Banquet.</p>

          <div className="flex items-center gap-1 text-[#c4c7c7] font-label">
            <span>Built with ❤️ by</span>
            <a
              href="https://abhishek.nainix.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] hover:underline font-semibold tracking-wider transition-colors"
            >
              Abhishek
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
