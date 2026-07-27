import React from 'react';
import { X, Home, Bed, Utensils, PartyPopper, PhoneCall, MapPin, Calendar } from 'lucide-react';

export default function MobileDrawer({ isOpen, onClose, activeTab, setActiveTab, onOpenBooking }) {
  if (!isOpen) return null;

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'rooms', label: 'Luxury Rooms & Suites', icon: Bed },
    { id: 'dining', label: 'Fine Dining & Bar', icon: Utensils },
    { id: 'banquets', label: 'Banquets & Weddings', icon: PartyPopper }
  ];

  const handleSelect = (id) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Overlay Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Drawer Content */}
      <aside className="relative w-80 max-w-[85vw] h-full max-h-screen bg-[#1c1b1b] border-r border-[#D4AF37]/30 flex flex-col justify-between shadow-2xl z-10 animate-fade-in overflow-y-auto">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37]/50 overflow-hidden shadow-[0_0_12px_rgba(212,175,55,0.4)] bg-black shrink-0">
                <img src="/logo.png" alt="The Royal Crown Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-serif font-bold text-base text-[#D4AF37] tracking-wider block">
                  The Royal Crown
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#c4c7c7] font-semibold block">
                  Restaurant & Banquet • Hajipur
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#c4c7c7] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-label text-sm font-semibold transition-all cursor-pointer ${isActive
                      ? 'bg-gradient-to-r from-[#D4AF37]/20 to-[#B8860B]/10 text-[#D4AF37] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                      : 'text-[#e5e2e1] hover:bg-white/5 hover:text-[#D4AF37]'
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#D4AF37]' : 'text-[#c4c7c7]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Info & Action */}
        <div className="p-6 border-t border-white/10 space-y-4 bg-[#141313]">
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full brushed-gold brushed-gold-hover py-3.5 rounded-lg font-label text-xs tracking-[0.15em] font-bold uppercase flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book A Stay / Event</span>
          </button>

          <div className="space-y-2 pt-2 text-xs text-[#c4c7c7] font-label">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
              <span>24/7 VIP Line: +1 (800) 555-PARTY</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>777 Grand Royale Blvd, Beverly Luxury Zone</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
