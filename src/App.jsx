import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MobileDrawer from './components/MobileDrawer';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LightboxModal from './components/LightboxModal';
import Toast from './components/Toast';

import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Dining from './pages/Dining';
import Banquets from './pages/Banquets';

export default function App() {
  // Initialize activeTab from window.location.hash or fallback to 'home'
  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return ['home', 'rooms', 'dining', 'banquets'].includes(hash) ? hash : 'home';
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Scroll to top of page whenever activeTab changes & sync URL hash
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.location.hash !== `#${activeTab}`) {
      window.history.replaceState(null, '', `#${activeTab}`);
    }
  }, [activeTab]);

  // Handle browser back/forward and hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'rooms', 'dining', 'banquets'].includes(hash)) {
        setActiveTab(hash);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Ensure scroll is at top on fresh page load/reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState('room');
  const [bookingItem, setBookingItem] = useState(null);

  // Lightbox Gallery State
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Toast State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleOpenBooking = (type = 'room', item = null) => {
    setBookingType(type);
    setBookingItem(item);
    setIsBookingOpen(true);
  };

  const handleOpenLightbox = (images, startIndex = 0) => {
    setLightboxImages(images);
    setLightboxIndex(startIndex);
    setIsLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] flex flex-col justify-between selection:bg-[#D4AF37] selection:text-[#141313] transition-colors duration-400">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={handleOpenBooking}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      {/* Main Content View */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <Home 
            setActiveTab={setActiveTab} 
            onOpenBooking={handleOpenBooking} 
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {activeTab === 'rooms' && (
          <Rooms 
            onOpenBooking={handleOpenBooking} 
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {activeTab === 'dining' && (
          <Dining 
            onOpenBooking={handleOpenBooking} 
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {activeTab === 'banquets' && (
          <Banquets 
            onOpenBooking={handleOpenBooking} 
            onOpenLightbox={handleOpenLightbox}
            showToast={showToast} 
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenBooking={() => handleOpenBooking('room')}
        showToast={showToast}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => handleOpenBooking('room')}
      />

      {/* Universal Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialType={bookingType}
        initialItem={bookingItem}
        showToast={showToast}
      />

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        setCurrentIndex={setLightboxIndex}
      />

      {/* Toast System */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

