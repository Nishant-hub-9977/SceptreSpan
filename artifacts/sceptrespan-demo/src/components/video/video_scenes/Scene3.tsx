import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sceneTransitions } from '@/lib/video/animations';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
      setTimeout(() => setPhase(4), 5000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 p-12 flex flex-col justify-center"
      {...sceneTransitions.slideUp}
    >
      <div className="flex w-full gap-8 h-[80vh]">
        <motion.div 
          className="w-1/2 bg-[var(--color-bg-muted)] p-8 rounded-2xl border border-white/10 flex flex-col justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-[1.5vw] font-mono text-[var(--color-text-secondary)] mb-4">Command 1</div>
          <div className="text-[2vw] font-bold text-[var(--color-primary)] mb-8">
            "Move servo arm to 90 degrees safely."
          </div>
          
          <motion.div 
            className="flex items-center gap-4 bg-[var(--color-bg-dark)] p-4 rounded-lg border border-[var(--color-success)]"
            initial={{ opacity: 0 }}
            animate={phase >= 1 ? { opacity: 1 } : { opacity: 0 }}
          >
            <span className="text-[var(--color-success)] font-bold text-[1.2vw]">APPROVED</span>
            <span className="text-[1vw] text-[var(--color-text-secondary)]">Moving servo to 90°</span>
          </motion.div>
        </motion.div>

        <motion.div 
          className="w-1/2 bg-[var(--color-bg-muted)] p-8 rounded-2xl border border-white/10 flex flex-col justify-center relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        >
          <div className="text-[1.5vw] font-mono text-[var(--color-text-secondary)] mb-4">Command 2</div>
          <div className="text-[2vw] font-bold text-[var(--color-warning)] mb-8">
            "Dance elegantly across the room."
          </div>
          
          <motion.div 
            className="flex items-center gap-4 bg-[var(--color-bg-dark)] p-4 rounded-lg border border-[var(--color-warning)]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={phase >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          >
            <span className="text-[var(--color-warning)] font-bold text-[1.2vw]">HUMAN REVIEW REQUIRED</span>
            <span className="text-[1vw] text-[var(--color-text-secondary)]">Vague intent detected</span>
          </motion.div>
          
          {phase >= 3 && (
            <motion.div 
              className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-warning)] blur-[80px] opacity-20"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}