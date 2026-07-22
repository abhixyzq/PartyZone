import React, { useState } from 'react';
import { X, Calendar, Users, Bed, Utensils, PartyPopper, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { ROOMS_DATA } from '../data/roomsData';

export default function BookingModal({ isOpen, onClose, initialType = 'room', initialItem = null, showToast }) {
  if (!isOpen) return null;

  const [bookingType, setBookingType] = useState(initialType); // 'room', 'table', 'event'
  const [selectedRoom, setSelectedRoom] = useState(initialItem?.id || ROOMS_DATA[0].id);
  const [checkIn, setCheckIn] = useState('2026-08-01');
  const [checkOut, setCheckOut] = useState('2026-08-03');
  const [guests, setGuests] = useState('2');
  const [timeSlot, setTimeSlot] = useState('20:00');
  const [diningArea, setDiningArea] = useState('Rooftop Terrace');
  const [eventType, setEventType] = useState('Wedding Reception');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const roomObj = ROOMS_DATA.find(r => r.id === selectedRoom) || ROOMS_DATA[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    showToast(`Reservation confirmed for ${name || 'VIP Guest'}! Our Butler Concierge will contact you shortly.`, 'success');
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-[#1c1b1b] border border-[#D4AF37]/40 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 overflow-hidden my-auto animate-fade-in text-[#e5e2e1]">
        
        {/* Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-[#141313] via-[#201f1f] to-[#141313] border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-label uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" /> VIP RESERVATION SANCTUM
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {bookingType === 'room' && 'Reserve Your Luxury Suite'}
              {bookingType === 'table' && 'Reserve A Fine Dining Table'}
              {bookingType === 'event' && 'Inquire For Grand Event / Banquet'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#c4c7c7] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Booking Type Switcher */}
        {!isSubmitted && (
          <div className="p-4 bg-[#141313] border-b border-white/10 flex items-center justify-center gap-2 sm:gap-4">
            <button
              onClick={() => setBookingType('room')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-label uppercase font-bold tracking-wider transition-all cursor-pointer ${
                bookingType === 'room'
                  ? 'brushed-gold shadow-md'
                  : 'bg-[#2b2a2a] text-[#c4c7c7] hover:text-white'
              }`}
            >
              <Bed className="w-4 h-4" />
              <span>Luxury Rooms</span>
            </button>

            <button
              onClick={() => setBookingType('table')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-label uppercase font-bold tracking-wider transition-all cursor-pointer ${
                bookingType === 'table'
                  ? 'brushed-gold shadow-md'
                  : 'bg-[#2b2a2a] text-[#c4c7c7] hover:text-white'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Fine Dining</span>
            </button>

            <button
              onClick={() => setBookingType('event')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-label uppercase font-bold tracking-wider transition-all cursor-pointer ${
                bookingType === 'event'
                  ? 'brushed-gold shadow-md'
                  : 'bg-[#2b2a2a] text-[#c4c7c7] hover:text-white'
              }`}
            >
              <PartyPopper className="w-4 h-4" />
              <span>Grand Events</span>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-3xl font-bold text-white">Reservation Confirmed</h4>
                <p className="text-sm text-[#c4c7c7] max-w-md mx-auto">
                  Thank you, <span className="text-[#D4AF37] font-semibold">{name || 'Valued Guest'}</span>. Your reservation request has been transmitted directly to our Chief Butler.
                </p>
              </div>

              <div className="bg-[#141313] border border-[#D4AF37]/30 rounded-xl p-4 max-w-md mx-auto text-left text-xs space-y-2 font-label">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Reservation Type:</span>
                  <span className="font-bold text-[#D4AF37] uppercase">{bookingType}</span>
                </div>
                {bookingType === 'room' && (
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Suite Selected:</span>
                    <span className="text-white font-semibold">{roomObj.name}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Contact Phone:</span>
                  <span className="text-white font-semibold">{phone || '+1 (555) 019-2831'}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="brushed-gold brushed-gold-hover px-8 py-3 rounded-lg font-label text-xs tracking-widest uppercase font-bold cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* ROOM BOOKING FIELDS */}
              {bookingType === 'room' && (
                <>
                  <div>
                    <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                      Select Suite / Villa
                    </label>
                    <select
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full bg-[#141313] border border-white/20 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      {ROOMS_DATA.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — ${room.price}/night ({room.capacity})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Check-In Date
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Check-Out Date
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="8">8+ Guests (VIP Villa)</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* FINE DINING TABLE FIELDS */}
              {bookingType === 'table' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Reservation Date
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Time Slot
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="18:30">6:30 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:30">8:30 PM (Chef's Special)</option>
                        <option value="21:30">9:30 PM (Late Lounge)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Party Size
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="2">2 Guests (Romantic)</option>
                        <option value="4">4 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="10">10+ Guests (Private Salon)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                      Dining Atmosphere / Location
                    </label>
                    <select
                      value={diningArea}
                      onChange={(e) => setDiningArea(e.target.value)}
                      className="w-full bg-[#141313] border border-white/20 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Rooftop Terrace">Rooftop Panoramic Terrace</option>
                      <option value="Main Dining Room">Main Imperial Dining Room</option>
                      <option value="Private Speakeasy Vault">Private Speakeasy Vault</option>
                      <option value="Chef Table">Chef's Kitchen Counter Experience</option>
                    </select>
                  </div>
                </>
              )}

              {/* BANQUET EVENT INQUIRY FIELDS */}
              {bookingType === 'event' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Event Type
                      </label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="Wedding Reception">Wedding Reception</option>
                        <option value="Milestone Birthday Party">Milestone Birthday Party</option>
                        <option value="Corporate Gala & Awards">Corporate Gala & Awards</option>
                        <option value="Private VIP Cocktail Night">Private VIP Cocktail Night</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-2">
                        Expected Guests
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 150 Guests"
                        min="20"
                        max="1000"
                        required
                        className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* GUEST CONTACT DETAILS */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h4 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                  <span>Guest & Contact Details</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lord Alexander Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="vip@sterling.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-label uppercase tracking-wider text-gray-400 mb-1">
                    Special Requests & Butler Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="e.g. Chilled Dom Pérignon upon arrival, dietary allergies, champagne toast..."
                    className="w-full bg-[#141313] border border-white/20 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full brushed-gold brushed-gold-hover py-4 rounded-xl font-label text-xs tracking-[0.2em] font-bold uppercase shadow-xl transition-all cursor-pointer"
                >
                  CONFIRM VIP RESERVATION
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
