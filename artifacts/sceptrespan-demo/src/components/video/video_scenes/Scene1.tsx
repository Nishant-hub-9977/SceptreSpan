import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sceneTransitions } from '@/lib/video/animations';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 4000), // exit
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center text-center p-12"
      {...sceneTransitions.fadeBlur}
    >
      <motion.div
        className="w-24 h-24 mb-8 border-4 border-[var(--color-primary)] rounded-full flex items-center justify-center"
        initial={{ scale: 0, rotate: -90 }}
        animate={phase >= 1 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="w-12 h-12 bg-[var(--color-primary)] rounded-full"></div>
      </motion.div>
      
      <motion.h1 
        className="text-[5vw] font-bold leading-tight mb-4"
        initial={{ opacity: 0, y: 50 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        SceptreSpan
      </motion.h1>

      <motion.p
        className="text-[2vw] text-[var(--color-text-secondary)] max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        A governed AI command bridge for edge, robotics, and security operations.
      </motion.p>
    </motion.div>
  );
}