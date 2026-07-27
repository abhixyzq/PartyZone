import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const item = TESTIMONIALS_DATA[currentIndex];

  return (
    <div className="relative glass-card p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 max-w-4xl mx-auto shadow-2xl overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6">
        
        {/* Top Icon */}
        <div className="w-12 h-12 rounded-full bg-[#141313] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]">
          <Quote className="w-6 h-6" />
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => {
            const isFilled = i < Math.round(item?.rating || 5);
            return (
              <Star
                key={i}
                className={`w-5 h-5 ${isFilled ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-600'}`}
              />
            );
          })}
        </div>

        {/* Quote */}
        <blockquote className="font-serif italic text-xl sm:text-2xl text-white/90 leading-relaxed max-w-2xl">
          "{item.quote}"
        </blockquote>

        {/* Guest Profile */}
        <div className="flex items-center gap-4 pt-2">
          <img
            src={item.avatar}
            alt={item.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37] shadow-md"
          />
          <div className="text-left font-label">
            <h4 className="font-bold text-white text-base">{item.name}</h4>
            <p className="text-xs text-[#D4AF37] font-medium uppercase tracking-wider">{item.title}</p>
          </div>
        </div>

        {/* Carousel Navigation */}
        <div className="flex items-center gap-4 pt-4">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-[#141313] border border-white/15 text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/20'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full bg-[#141313] border border-white/15 text-[#c4c7c7] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
