import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sceneTransitions } from '@/lib/video/animations';

export function Scene2() {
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
      {...sceneTransitions.clipPolygon}
    >
      <div className="flex w-full gap-8 h-[80vh]">
        <motion.div 
          className="w-1/3 bg-[var(--color-bg-muted)] p-8 rounded-2xl border border-white/10 flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[1.5vw] font-mono text-[var(--color-text-secondary)] mb-4">Command</div>
          <div className="text-[2vw] font-bold text-[var(--color-primary)]">
            "Turn LED 1 on for 3 seconds."
          </div>
        </motion.div>

        <motion.div 
          className="w-1/3 flex flex-col gap-4 justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={phase >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        >
          <div className="bg-[var(--color-bg-muted)] p-6 rounded-xl border border-white/10 font-mono text-[1vw]">
            <div className="text-[var(--color-secondary)]">// Parsed Intent</div>
            <div>{`{ "device": "LED_1", "state": "ON", "duration": 3 }`}</div>
          </div>
          <motion.div 
            className="bg-[var(--color-bg-muted)] p-6 rounded-xl border border-[var(--color-success)]"
            initial={{ opacity: 0 }}
            animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
          >
            <div className="text-[var(--color-success)] font-bold text-[1.2vw] mb-2 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--color-success)] inline-block"></span>
              Governance Gate: APPROVED
            </div>
            <div className="text-[1vw] text-[var(--color-text-secondary)]">Authority & Boundaries Verified</div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="w-1/3 bg-[var(--color-bg-muted)] p-8 rounded-2xl border border-white/10 flex flex-col items-center justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={phase >= 3 ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
        >
          <div className="text-[1.5vw] text-[var(--color-text-secondary)] mb-8">Hardware Simulator</div>
          <motion.div 
            className="w-32 h-32 rounded-full border-4 border-white/20"
            animate={phase >= 3 ? { backgroundColor: 'var(--color-primary)', boxShadow: '0 0 60px var(--color-primary)' } : { backgroundColor: 'transparent' }}
          ></motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}