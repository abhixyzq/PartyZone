import React from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ 
  children, 
  onClick, 
  className = '', 
  variant = 'gold', // 'gold' | 'ghost' | 'dark'
  type = 'button'
}) {
  const baseStyles = "relative inline-flex items-center justify-center font-label text-xs tracking-[0.18em] uppercase font-bold px-7 py-3.5 rounded-lg overflow-hidden shine-sweep cursor-pointer transition-all duration-300 transform-gpu";
  
  const variantStyles = {
    gold: "brushed-gold shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:brightness-110",
    ghost: "bg-black/40 border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] backdrop-blur-md magnetic-btn-ghost",
    dark: "bg-[#2b2a2a] text-[#e5e2e1] hover:bg-[#353434] hover:text-white border border-white/10 magnetic-btn-dark"
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.gold} ${className}`}
    >
      {children}
    </motion.button>
  );
}
