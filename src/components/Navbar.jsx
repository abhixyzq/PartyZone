import React, { useEffect, useState } from 'react';
import { Menu, Phone, CalendarCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Navbar({ activeTab, setActiveTab, onOpenBooking, onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'rooms', label: 'Luxury Rooms' },
    { id: 'dining', label: 'Fine Dining' },
    { id: 'banquets', label: 'Banquets & Weddings' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'scrolled bg-[#141313]/95 backdrop-blur-2xl border-b border-[#D4AF37]/25 shadow-[0_10px_30px_rgba(0,0,0,0.7)] py-0'
        : 'bg-transparent border-b border-white/10 py-1 sm:py-2'
      }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">

        {/* Left Side: Drawer Toggle & Generated Logo */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button
            onClick={onOpenDrawer}
            className="p-1.5 sm:p-2 text-[#D4AF37] hover:bg-[#2b2a2a]/60 rounded-lg lg:hidden transition-colors shrink-0 cursor-pointer"
            aria-label="Toggle navigation drawer"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); setActiveTab('home'); }}
            className="flex items-center gap-2 sm:gap-3 min-w-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.35)] bg-black shrink-0">
              <img src="/logo.png" alt="The Royal Crown Logo" className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-serif text-sm sm:text-xl font-bold tracking-wider sm:tracking-[0.18em] text-[#D4AF37] truncate">
                The Royal Crown
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-wider sm:tracking-[0.25em] text-[#c4c7c7] font-label uppercase font-medium truncate">
                Restaurant & Banquet • Hajipur
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative font-label text-xs tracking-[0.15em] uppercase font-semibold transition-all py-2 cursor-pointer nav-item-link ${isActive
                    ? 'text-[#D4AF37] gold-text-glow active-nav-link'
                    : 'text-white/90 hover:text-[#D4AF37] inactive-nav-link'
                  }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37] rounded-full shadow-[0_0_10px_#D4AF37]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <a
            href="tel:+18005557278"
            className="hidden sm:flex items-center gap-2 text-xs font-label font-medium text-[#c4c7c7] hover:text-[#D4AF37] transition-colors px-3.5 py-2 rounded-full border border-white/10 hover:border-[#D4AF37]/40"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>VIP Concierge</span>
          </a>

          <MagneticButton onClick={() => onOpenBooking()} variant="gold" className="px-3 sm:px-7 py-2 sm:py-3.5 text-[10px] sm:text-xs">
            <span className="flex items-center gap-1.5 sm:gap-2">
              <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>RESERVE</span>
            </span>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
