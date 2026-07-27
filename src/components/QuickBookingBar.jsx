import React, { useState } from 'react';
import { Calendar, Users, Sparkles, Search } from 'lucide-react';

export default function QuickBookingBar({ onOpenBooking }) {
  const [checkIn, setCheckIn] = useState('2026-08-01');
  const [checkOut, setCheckOut] = useState('2026-08-03');
  const [guests, setGuests] = useState('2 Guests');
  const [category, setCategory] = useState('Deluxe Room');

  const handleSearch = (e) => {
    e.preventDefault();
    onOpenBooking('room');
  };

  return (
    <div className="relative max-w-5xl mx-auto px-4 -mt-16 z-30">
      <form
        onSubmit={handleSearch}
        className="glass-card p-4 sm:p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-[#D4AF37]/30 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        {/* Check-In & Check-Out */}
        <div className="space-y-1">
          <label className="text-[11px] font-label uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> Check-In & Out
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            />
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            />
          </div>
        </div>

        {/* Guests Select */}
        <div className="space-y-1">
          <label className="text-[11px] font-label uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> Guests & Capacity
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            <option value="1 Guest">1 Guest</option>
            <option value="2 Guests">2 Guests (Couple)</option>
            <option value="4 Guests">4 Guests (Family)</option>
            <option value="8+ Guests">8+ Guests (Group/Event)</option>
          </select>
        </div>

        {/* Experience Type */}
        <div className="space-y-1">
          <label className="text-[11px] font-label uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Experience Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#1c1b1b] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            <option value="Deluxe Room">Deluxe Room</option>
            <option value="Executive Room">Executive Room</option>
            <option value="Family Suite">Family Suite</option>
            <option value="Premium AC Room">Premium AC Room</option>
            <option value="Family Dining Table">Family Dining Table</option>
            <option value="Grand Banquet Hall">Grand Banquet Hall</option>
          </select>
        </div>

        {/* CTA Button */}
        <div>
          <button
            type="submit"
            className="w-full brushed-gold py-3 rounded-lg font-label text-xs tracking-[0.15em] font-bold uppercase flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer hover:brightness-110"
          >
            <Search className="w-4 h-4" />
            <span>Check Availability</span>
          </button>
        </div>
      </form>
    </div>
  );
}

