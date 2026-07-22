import React from 'react';
import { motion } from 'framer-motion';

export default function MotionReveal({ 
  children, 
  delay = 0, 
  duration = 0.8, 
  yOffset = 24, 
  className = '' 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1] // Custom luxury cubic-bezier
      }}
      className={`gpu-layer ${className}`}
    >
      {children}
    </motion.div>
  );
}
