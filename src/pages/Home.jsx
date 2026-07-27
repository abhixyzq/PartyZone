import React from 'react';
import { Crown, Sparkles, ArrowRight, PartyPopper, Star } from 'lucide-react';
import QuickBookingBar from '../components/QuickBookingBar';
import TestimonialCarousel from '../components/TestimonialCarousel';
import MotionReveal from '../components/MotionReveal';
import TextReveal from '../components/TextReveal';
import LuxuryImage from '../components/LuxuryImage';
import MagneticButton from '../components/MagneticButton';
import AnimatedCounter from '../components/AnimatedCounter';
import { ROOMS_DATA } from '../data/roomsData';

import cover1 from '../assets/cover1.png';
import cover2 from '../assets/cover2.png';

export default function Home({ setActiveTab, onOpenBooking, onOpenLightbox }) {
  const featuredRooms = ROOMS_DATA.slice(0, 3);

  return (
    <div className="space-y-24 pb-16">

      {/* HERO SECTION WITH KEN BURNS */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-36 pb-24 overflow-hidden dark-overlay-section">

        {/* Background Image with Ken Burns pan */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="w-full h-full animate-ken-burns">
            <img
              src={cover1}
              alt="The Royal Crown Exterior"
              className="w-full h-full object-cover filter brightness-85 scale-105"
            />
          </div>
          <div className="absolute inset-0 hero-gradient-overlay" />
        </div>

        {/* Ambient Gold Light Layer */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/12 rounded-full blur-[160px] pointer-events-none" />

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">

          <MotionReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 border border-[#D4AF37]/40 backdrop-blur-md">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                4.1★ RATED RESTAURANT & BANQUET • HAJIPUR
              </span>
            </div>
          </MotionReveal>

          <div className="space-y-3">
            <TextReveal
              text="THE ROYAL CROWN"
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] justify-center"
              delay={0.2}
            />
            <TextReveal
              text="RESTAURANT & BANQUET"
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight gold-gradient-text gold-text-glow drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] justify-center"
              delay={0.4}
            />
          </div>

          <MotionReveal delay={0.5}>
            <p className="text-base sm:text-lg text-white font-serif italic max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              "A culinary jewel nestled in the heart of Hajipur, Bihar."
            </p>
            <p className="text-xs sm:text-sm text-gray-200 font-label max-w-xl mx-auto mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Authentic Chinese, Mughlai, North Indian & Italian Cuisines • Kebab & Biryani Specials • ₹700 for two
            </p>
          </MotionReveal>

          <MotionReveal delay={0.7}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <MagneticButton
                onClick={() => onOpenBooking('room')}
                variant="gold"
                className="w-full sm:w-auto"
              >
                <span className="flex items-center gap-3">
                  <span>RESERVE ROOM NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={() => setActiveTab('banquets')}
                variant="ghost"
                className="w-full sm:w-auto"
              >
                <span className="flex items-center gap-2">
                  <PartyPopper className="w-4 h-4 text-[#D4AF37]" />
                  <span>Explore Banquets</span>
                </span>
              </MagneticButton>
            </div>
          </MotionReveal>

        </div>
      </section>

      {/* QUICK BOOKING BAR */}
      <MotionReveal yOffset={30}>
        <QuickBookingBar onOpenBooking={onOpenBooking} />
      </MotionReveal>

      {/* HERITAGE & DISTINCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="glass-card rounded-3xl p-8 sm:p-14 border border-[#D4AF37]/25 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div className="space-y-6">
              <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Heritage of Excellence
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Hajipur's Premier Destination for <span className="gold-gradient-text">Grand Celebrations & Dining</span>
              </h2>

              <p className="text-sm sm:text-base text-[#c4c7c7] leading-relaxed font-label">
                The Royal Crown is Hajipur's favorite multi-cuisine restaurant and celebration venue. Located at Lower Dakbunglow Road, we offer comfortable AC rooms, authentic Chinese, Mughlai & North Indian delicacies, and a grand banquet hall for weddings & special events.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10 font-label">
                <div>
                  <div className="font-serif text-3xl font-bold text-[#D4AF37]">
                    <AnimatedCounter to={24} suffix="/7" />
                  </div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">Room & Table Service</div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-[#D4AF37]">
                    <AnimatedCounter to={100} suffix="%" />
                  </div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">AC Rooms & Banquet</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <LuxuryImage
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
                alt="Deluxe Room Interior"
                containerClassName="rounded-2xl border-2 border-[#D4AF37]/30 shadow-2xl h-[400px]"
                onClick={() => onOpenLightbox([
                  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
                  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
                ], 0)}
              />

              {/* Floating Gold Badge */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl border border-[#D4AF37]/50 flex items-center gap-3 shadow-2xl">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#141313] flex items-center justify-center font-bold">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-serif font-bold text-sm text-white">4.1★ Top Rated Restaurant & Banquet</div>
                  <div className="text-[11px] text-[#D4AF37] font-label">110+ Google & 88+ Justdial Reviews</div>
                </div>
              </div>
            </div>

          </div>
        </MotionReveal>
      </section>

      {/* FEATURED LUXURY ROOMS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <span className="text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                ACCOMMODATIONS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Comfortable AC Rooms & Family Suites
              </h2>
            </div>

            <button
              onClick={() => setActiveTab('rooms')}
              className="flex items-center gap-2 text-xs font-label uppercase font-bold tracking-widest text-[#D4AF37] hover:text-white transition-colors cursor-pointer"
            >
              <span>View All Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-8">
          {featuredRooms.map((room, idx) => (
            <MotionReveal key={room.id} delay={idx * 0.1}>
              <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-between group h-full">

                <LuxuryImage
                  src={room.image}
                  alt={room.name}
                  containerClassName="h-32 sm:h-60"
                  onClick={() => onOpenLightbox(room.gallery || [room.image], 0)}
                />

                <div className="p-3 sm:p-6 space-y-2 sm:space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-center justify-between text-[9px] sm:text-xs text-[#c4c7c7] font-label">
                      <span className="truncate">{room.size}</span>
                      <span className="flex items-center gap-1 text-[#D4AF37] shrink-0">
                        <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#D4AF37]" /> {room.rating}
                      </span>
                    </div>

                    <h3 className="font-serif text-xs sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1 sm:line-clamp-none">
                      {room.name}
                    </h3>

                    <p className="text-[10px] sm:text-xs text-[#c4c7c7] font-label line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                    <div>
                      <span className="font-serif text-sm sm:text-2xl font-bold text-[#D4AF37]">₹{room.price}</span>
                      <span className="text-[9px] sm:text-[11px] text-gray-400 font-label ml-0.5 sm:ml-1">/ night</span>
                    </div>

                    <MagneticButton
                      onClick={() => onOpenBooking('room', room)}
                      variant="gold"
                      className="px-2 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[11px]"
                    >
                      Reserve
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* BANQUET & CELEBRATIONS PREVIEW */}
      <section className="relative bg-[#0e0e0e] py-20 border-y border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <MotionReveal>
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                GRAND BANQUETS & CELEBRATION LAWN
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                Host Unforgettable Celebrations
              </h2>
              <p className="text-sm text-[#c4c7c7] font-label leading-relaxed">
                From grand wedding receptions to birthday parties and family galas, our banquet hall accommodates up to <AnimatedCounter to={800} /> guests with quality audio and custom stage decor in Hajipur.
              </p>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <MotionReveal delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-[380px] dark-overlay-card">
                <LuxuryImage
                  src={cover2}
                  alt="Grand Banquet Hall"
                  containerClassName="h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end space-y-3 pointer-events-none">
                  <span className="text-xs font-label text-[#D4AF37] uppercase tracking-widest font-bold">
                    Up to 800 Guests
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">The Royal Crown Grand Banquet</h3>
                  <p className="text-xs text-[#c4c7c7] font-label">Royal lighting, motorized screens, AC comfort, and dedicated catering kitchen.</p>
                  <div className="pointer-events-auto pt-2">
                    <MagneticButton onClick={() => setActiveTab('banquets')} variant="gold">
                      Inquire Venue
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-[380px] dark-overlay-card">
                <LuxuryImage
                  src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80"
                  alt="Celebration Lawn"
                  containerClassName="h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end space-y-3 pointer-events-none">
                  <span className="text-xs font-label text-[#D4AF37] uppercase tracking-widest font-bold">
                    Up to 500 Guests
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">Royal Celebration Garden Lawn</h3>
                  <p className="text-xs text-[#c4c7c7] font-label">Open-air venue lit by decorative lights for evening receptions and parties.</p>
                  <div className="pointer-events-auto pt-2">
                    <MagneticButton onClick={() => setActiveTab('banquets')} variant="gold">
                      Inquire Venue
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>

        </div>
      </section>

      {/* FINE DINING PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            <LuxuryImage
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
              alt="Mutton Dum Biryani"
              containerClassName="h-[360px] rounded-2xl border border-white/20"
              onClick={() => onOpenLightbox(["https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80"], 0)}
            />

            <div className="space-y-6">
              <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                AUTHENTIC MULTI-CUISINE
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Mughlai, Biryani & Chinese Delicacies
              </h2>

              <p className="text-sm text-[#c4c7c7] font-label leading-relaxed">
                Indulge in authentic Dum Biryani, Galouti Kebabs, Murgh Butter Masala, Paneer Lababdar, Hakka Noodles and Italian pasta, freshly prepared by expert chefs in Hajipur.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <MagneticButton onClick={() => onOpenBooking('table')} variant="gold">
                  Reserve A Table
                </MagneticButton>

                <MagneticButton onClick={() => setActiveTab('dining')} variant="dark">
                  Explore Full Menu
                </MagneticButton>
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>

      {/* MEMORY MIRROR TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <MotionReveal>
          <div className="text-center space-y-2">
            <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              THE MEMORY MIRROR
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              VIP Guest Reflections
            </h2>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.2}>
          <TestimonialCarousel />
        </MotionReveal>
      </section>

    </div>
  );
}
