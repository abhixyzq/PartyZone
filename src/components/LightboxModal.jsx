import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ isOpen, onClose, images = [], currentIndex = 0, setCurrentIndex }) {
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images.length, onClose, setCurrentIndex]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImg = images[currentIndex] || images[0];
  const currentImageUrl = typeof currentImg === 'string' ? currentImg : currentImg?.src || currentImg?.image || '';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Content Box */}
          <div className="relative z-10 max-w-6xl w-full max-h-[90vh] flex flex-col items-center justify-center">

            {/* Header Bar */}
            <div className="w-full flex items-center justify-between p-4 text-white">
              <span className="font-serif text-sm tracking-wider text-[#D4AF37]">
                The Royal Crown • LUXURY GALLERY ({currentIndex + 1} / {images.length})
              </span>
              <button
                onClick={onClose}
                className="p-2 text-gray-300 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Image Crossfade Container */}
            <div className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={currentImageUrl}
                  alt="Luxury Gallery Preview"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-full max-h-full object-contain"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer backdrop-blur-md"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer backdrop-blur-md"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 pt-4 overflow-x-auto horizontal-scroll-hide max-w-full px-4">
                {images.map((img, idx) => {
                  const url = typeof img === 'string' ? img : img?.src || img?.image || '';
                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${currentIndex === idx ? 'border-[#D4AF37] scale-105 shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'border-white/10 opacity-50 hover:opacity-100'
                        }`}
                    >
                      <img src={url} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            )}

          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
