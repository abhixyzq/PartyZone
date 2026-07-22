import React, { useState } from 'react';
import { Star, Check, Users, Maximize, BedDouble, Eye, Crown, Sparkles, ShieldCheck, PhoneCall } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import TextReveal from '../components/TextReveal';
import LuxuryImage from '../components/LuxuryImage';
import MagneticButton from '../components/MagneticButton';
import { ROOMS_DATA } from '../data/roomsData';

export default function Rooms({ onOpenBooking, onOpenLightbox }) {
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Accommodations' },
    { id: 'penthouse', label: 'Penthouse Suites' },
    { id: 'party-villas', label: 'Celebration Villas' },
    { id: 'suites', label: 'Executive Suites' }
  ];

  const filteredRooms = filterCategory === 'all'
    ? ROOMS_DATA
    : ROOMS_DATA.filter(r => r.category === filterCategory);

  return (
    <div className="pt-36 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Banner */}
      <MotionReveal className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/40 text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
          <Crown className="w-3.5 h-3.5" /> LUXURY SANCTUARIES
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-white">
          Unrivaled Accommodations
        </h1>
        <p className="text-sm sm:text-base text-[#c4c7c7] font-serif italic leading-relaxed">
          Designed for absolute privacy, acoustic perfection, and uncompromising elegance. Every penthouse features 24/7 personal butler service and dedicated celebration spaces.
        </p>
      </MotionReveal>

      {/* Category Tabs */}
      <MotionReveal delay={0.15} className="flex items-center justify-center flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-label uppercase font-bold tracking-wider transition-all cursor-pointer ${
              filterCategory === cat.id
                ? 'brushed-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                : 'bg-[#1c1b1b] border border-white/10 text-[#c4c7c7] hover:border-[#D4AF37]/50 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </MotionReveal>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {filteredRooms.map((room, idx) => (
          <MotionReveal key={room.id} delay={idx * 0.1}>
            <div className="glass-card rounded-3xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition-all duration-400 flex flex-col justify-between group shadow-xl h-full">
              
              {/* Image & Gallery Trigger */}
              <LuxuryImage
                src={room.image}
                alt={room.name}
                containerClassName="h-72"
                onClick={() => onOpenLightbox(room.gallery || [room.image], 0)}
              />

              {/* Room Specs & Details */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {room.name}
                    </h3>
                    <div className="text-right">
                      <span className="font-serif text-3xl font-extrabold text-[#D4AF37]">${room.price}</span>
                      <span className="block text-[11px] text-gray-400 font-label">{room.period}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#c4c7c7] font-label leading-relaxed">
                    {room.description}
                  </p>

                  {/* Key Attributes */}
                  <div className="grid grid-cols-3 gap-2 py-3 bg-[#141313] rounded-xl border border-white/10 text-center text-xs font-label">
                    <div className="p-2">
                      <Maximize className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
                      <span className="text-gray-300 block font-semibold">{room.size}</span>
                    </div>
                    <div className="p-2 border-x border-white/10">
                      <Users className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
                      <span className="text-gray-300 block font-semibold">{room.capacity}</span>
                    </div>
                    <div className="p-2">
                      <BedDouble className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
                      <span className="text-gray-300 block font-semibold truncate">{room.bed}</span>
                    </div>
                  </div>

                  {/* Amenities List */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-label uppercase tracking-widest text-[#D4AF37] font-semibold">
                      Suite Luxuries Included:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-label text-gray-300">
                      {room.amenities.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 border-t border-white/10">
                  <MagneticButton
                    onClick={() => onOpenBooking('room', room)}
                    variant="gold"
                    className="w-full py-3.5"
                  >
                    RESERVE SUITE
                  </MagneticButton>
                </div>

              </div>
            </div>
          </MotionReveal>
        ))}
      </div>

      {/* Butler Service VIP Banner */}
      <MotionReveal delay={0.2}>
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/40 flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-[#1c1b1b] via-[#201f1f] to-[#141313]">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> 24/7 DEDICATED CONCIERGE
            </span>
            <h3 className="font-serif text-3xl font-bold text-white">Need Customized Suite Arrangements?</h3>
            <p className="text-xs sm:text-sm text-[#c4c7c7] font-label leading-relaxed">
              Our Chief Butler will pre-stock your private bar with your vintage of choice, coordinate private DJ setups, or arrange helicopter transport.
            </p>
          </div>

          <MagneticButton onClick={() => onOpenBooking('room')} variant="gold">
            <span className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4" />
              <span>CONTACT BUTLER</span>
            </span>
          </MagneticButton>
        </div>
      </MotionReveal>

    </div>
  );
}
