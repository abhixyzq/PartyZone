import React, { useState } from 'react';
import { Utensils, ChefHat, Check } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import LuxuryImage from '../components/LuxuryImage';
import MagneticButton from '../components/MagneticButton';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function Dining({ onOpenBooking, onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="pt-36 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Banner */}
      <MotionReveal className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/40 text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
          <Utensils className="w-3.5 h-3.5" /> 4.1★ RATED GASTRONOMY • HAJIPUR
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-white">
          The Royal Crown Dining
        </h1>
        <p className="text-sm sm:text-base text-[#c4c7c7] font-serif italic leading-relaxed">
          "A culinary jewel nestled in the heart of Hajipur, Bihar."
        </p>
        
        {/* Quick Info Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-label">
          <span className="bg-[#1c1b1b] border border-[#D4AF37]/30 text-[#D4AF37] px-3 py-1 rounded-full">
            Chinese, Mughlai, North Indian & Italian
          </span>
          <span className="bg-[#1c1b1b] border border-white/10 text-white px-3 py-1 rounded-full">
            Avg. ₹700 for two
          </span>
          <span className="bg-[#1c1b1b] border border-white/10 text-emerald-400 px-3 py-1 rounded-full">
            Open until 11:00 PM
          </span>
          <span className="bg-[#1c1b1b] border border-white/10 text-gray-300 px-3 py-1 rounded-full">
            Home Delivery & Kids Menu
          </span>
        </div>
      </MotionReveal>

      {/* Menu Filter Tabs */}
      <MotionReveal delay={0.15} className="flex items-center justify-center flex-wrap gap-2.5">
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-label uppercase font-bold tracking-wider transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'brushed-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                : 'bg-[#1c1b1b] border border-white/10 text-[#c4c7c7] hover:border-[#D4AF37]/50 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </MotionReveal>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {filteredItems.map((item, idx) => (
          <MotionReveal key={item.id} delay={idx * 0.08}>
            <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg h-full">
              
              <LuxuryImage
                src={item.image}
                alt={item.name}
                containerClassName="h-28 sm:h-48"
                onClick={() => onOpenLightbox([item.image], 0)}
              />

              <div className="p-2.5 sm:p-5 space-y-2 sm:space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="text-[8px] sm:text-[10px] font-label uppercase tracking-wider font-semibold text-[#D4AF37] bg-[#141313] px-1.5 py-0.5 rounded border border-[#D4AF37]/30">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-0.5 sm:gap-2">
                    <h3 className="font-serif text-xs sm:text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1 sm:line-clamp-none">
                      {item.name}
                    </h3>
                    <span className="font-serif text-xs sm:text-base font-bold text-[#D4AF37] shrink-0">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="text-[10px] sm:text-xs text-[#c4c7c7] font-label line-clamp-2 sm:line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-white/10">
                  <MagneticButton
                    onClick={() => onOpenBooking('table')}
                    variant="dark"
                    className="w-full py-1.5 sm:py-2 text-[9px] sm:text-[11px] px-1.5 sm:px-7"
                  >
                    Order At Table
                  </MagneticButton>
                </div>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>

      {/* Group Dining & Party Orders Section */}
      <MotionReveal delay={0.2}>
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/40 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-gradient-to-r from-[#1c1b1b] to-[#141313]">
          <div className="space-y-6">
            <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-bold flex items-center gap-2">
              <ChefHat className="w-4 h-4" /> FAMILY & GROUP PARTY DINING
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Group Dining, Family Meals & Party Orders
            </h2>

            <p className="text-sm text-[#c4c7c7] font-label leading-relaxed">
              Planning a family gathering, birthday dinner, or office party in Hajipur? Enjoy our comfortable AC dining space, authentic Chinese, Mughlai & North Indian delicacies, and quick home delivery.
            </p>

            <div className="space-y-2 text-xs text-gray-300 font-label">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4AF37]" />
                <span>Spacious AC dining seating for family & large groups</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4AF37]" />
                <span>Special Kebab, Biryani & Chinese combo platters</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4AF37]" />
                <span>Fast home delivery & takeaway service across Hajipur</span>
              </div>
            </div>

            <div>
              <MagneticButton onClick={() => onOpenBooking('table')} variant="gold">
                RESERVE FAMILY TABLE
              </MagneticButton>
            </div>
          </div>

          <LuxuryImage
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
            alt="Family Dining Experience"
            containerClassName="h-[340px] rounded-2xl border border-[#D4AF37]/30"
            onClick={() => onOpenLightbox(["https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"], 0)}
          />
        </div>
      </MotionReveal>

    </div>
  );
}
