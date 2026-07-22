import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function LuxuryImage({ 
  src, 
  alt, 
  className = '', 
  containerClassName = '',
  onClick = null 
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden ${containerClassName} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <motion.img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        initial={{ scale: 1.06, filter: 'blur(10px)' }}
        animate={{
          scale: 1,
          filter: isLoaded ? 'blur(0px)' : 'blur(10px)'
        }}
        whileHover={{ scale: 1.04 }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1]
        }}
        className={`w-full h-full object-cover gpu-layer ${className}`}
      />
      {/* Subtle vignette layer */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
