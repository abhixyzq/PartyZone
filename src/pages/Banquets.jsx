import React, { useState } from 'react';
import { PartyPopper, Users, Sparkles, Calendar, Check, Send, Award, Music, Gift } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import LuxuryImage from '../components/LuxuryImage';
import MagneticButton from '../components/MagneticButton';
import { VENUES_DATA, PACKAGES_DATA } from '../data/banquetsData';

export default function Banquets({ onOpenBooking, onOpenLightbox, showToast }) {
  const [eventType, setEventType] = useState('Royal Wedding');
  const [guestsCount, setGuestsCount] = useState('250');
  const [eventDate, setEventDate] = useState('2026-10-15');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your Event Proposal request has been sent to our Executive Event Coordinator!', 'success');
  };

  return (
    <div className="pt-36 pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Banner */}
      <MotionReveal className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/40 text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
          <PartyPopper className="w-3.5 h-3.5" /> GRAND BALLROOMS & CELEBRATION LAWNS
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-white">
          Banquets & Weddings
        </h1>
        <p className="text-sm sm:text-base text-[#c4c7c7] font-serif italic leading-relaxed">
          Transform high-stakes events into extraordinary legends. Featuring crystal chandeliers, concert-grade acoustic engineering, and red carpet VIP entry.
        </p>
      </MotionReveal>

      {/* Venues Showcase */}
      <div className="space-y-10">
        <MotionReveal>
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-3xl font-bold text-white">Our Premier Celebration Venues</h2>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VENUES_DATA.map((venue, idx) => (
            <MotionReveal key={venue.id} delay={idx * 0.1}>
              <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between group shadow-xl h-full">
                
                <LuxuryImage
                  src={venue.image}
                  alt={venue.name}
                  containerClassName="h-60"
                  onClick={() => onOpenLightbox([venue.image], 0)}
                />

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                        {venue.name}
                      </h3>
                      <span className="text-[10px] font-label font-bold text-[#D4AF37] bg-black/80 px-2.5 py-1 rounded-full border border-[#D4AF37]/40 shrink-0">
                        {venue.capacity}
                      </span>
                    </div>

                    <p className="text-xs text-[#c4c7c7] font-label leading-relaxed">
                      {venue.description}
                    </p>

                    <div className="space-y-1.5 pt-2">
                      {venue.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-300 font-label">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <MagneticButton onClick={() => onOpenBooking('event')} variant="gold" className="w-full">
                      Inquire Venue
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Packages Section */}
      <div className="space-y-10">
        <MotionReveal>
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-3xl font-bold text-white">Curated Celebration Packages</h2>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PACKAGES_DATA.map((pkg, index) => (
            <MotionReveal key={index} delay={index * 0.1}>
              <div className="glass-card rounded-3xl p-8 border border-[#D4AF37]/30 flex flex-col justify-between space-y-6 hover:border-[#D4AF37] transition-all h-full">
                <div className="space-y-3">
                  <div className="font-serif text-2xl font-bold text-white">{pkg.title}</div>
                  <div className="font-serif text-3xl font-extrabold text-[#D4AF37]">{pkg.price}</div>
                  <p className="text-xs text-[#c4c7c7] font-serif italic">{pkg.subtitle}</p>

                  <div className="pt-4 space-y-2 border-t border-white/10">
                    {pkg.included.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs font-label text-gray-300">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <MagneticButton onClick={() => onOpenBooking('event')} variant="dark" className="w-full">
                  Request Proposal
                </MagneticButton>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Event Quotation & Inquiry Form */}
      <MotionReveal delay={0.15}>
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/40 max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-[#1c1b1b] to-[#141313]">
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs font-label uppercase tracking-[0.25em] text-[#D4AF37] font-bold flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4" /> BESPOKE EVENT PROPOSAL
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Plan Your Extraordinary Occasion
            </h2>
            <p className="text-xs sm:text-sm text-[#c4c7c7] font-label">
              Fill in your details below and our Executive Director of Celebrations will tailor a custom proposal.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">Proposal Request Received</h3>
              <p className="text-xs text-[#c4c7c7] font-label max-w-md mx-auto">
                Thank you, {contactName || 'VIP Host'}. Our Event Management office will reach out to you within 2 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-6 font-label">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Event Category
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                  >
                    <option value="Royal Wedding">Royal Wedding</option>
                    <option value="Milestone Birthday">Milestone Birthday Party</option>
                    <option value="Corporate Gala">Corporate Gala</option>
                    <option value="Private VIP Lounge Night">Private VIP Lounge Night</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Estimated Headcount
                  </label>
                  <input
                    type="number"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    required
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Target Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Host Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lady Victoria Sterling"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Host Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="host@sterlinggala.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    required
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>
              </div>

              <MagneticButton type="submit" variant="gold" className="w-full py-4">
                <span className="flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>SUBMIT PROPOSAL REQUEST</span>
                </span>
              </MagneticButton>
            </form>
          )}
        </div>
      </MotionReveal>

    </div>
  );
}
