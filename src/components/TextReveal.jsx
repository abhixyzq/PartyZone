import React from 'react';
import { motion } from 'framer-motion';

export default function TextReveal({ text, className = '', delay = 0 }) {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay }
    })
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 100,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    hidden: {
      opacity: 0,
      y: '100%',
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 100
      }
    }
  };

  return (
    <motion.div
      className={`inline-flex flex-wrap gap-x-3 gap-y-1 ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <span key={index} className="mask-text-wrapper overflow-hidden pb-1">
          <motion.span variants={child} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
