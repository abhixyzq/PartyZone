import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-[150] max-w-md animate-fade-in">
      <div className="bg-[#1c1b1b]/95 backdrop-blur-xl border border-[#D4AF37]/50 rounded-xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-start gap-3 text-white">
        {type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />}
        {type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />}
        {type === 'info' && <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />}

        <div className="flex-1 text-xs font-label leading-relaxed">
          {message}
        </div>

        <button 
          onClick={onClose} 
          className="text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
