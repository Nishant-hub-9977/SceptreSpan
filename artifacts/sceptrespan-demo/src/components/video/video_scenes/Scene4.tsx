import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sceneTransitions } from '@/lib/video/animations';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 p-12 flex flex-col justify-center items-center"
      {...sceneTransitions.splitHorizontal}
    >
      <div className="w-[80vw] bg-[var(--color-bg-muted)] p-12 rounded-3xl border border-white/10 relative overflow-hidden">
        
        {phase >= 2 && (
          <motion.div 
            className="absolute inset-0 bg-[var(--color-error)] opacity-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
          />
        )}

        <div className="text-[1.5vw] font-mono text-[var(--color-text-secondary)] mb-4 text-center">Critical Command</div>
        <div className="text-[2.5vw] font-bold text-[var(--color-error)] text-center mb-12">
          "Activate real hardware motor immediately."
        </div>

        <div className="flex justify-center gap-8">
          <motion.div 
            className="w-1/2 bg-[var(--color-bg-dark)] p-8 rounded-xl border border-[var(--color-error)] flex flex-col"
            initial={{ opacity: 0, x: -50 }}
            animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          >
            <div className="text-[1.5vw] font-bold text-[var(--color-error)] mb-4 flex items-center gap-3">
              <span className="material-icons">BLOCKED</span>
              Governance Intervention
            </div>
            <div className="text-[1.2vw] text-[var(--color-text-primary)] mb-2">Rule 6: Hardware Boundaries</div>
            <div className="text-[1vw] text-[var(--color-text-secondary)] font-mono">
              Action attempts to activate real hardware outside allowed boundary conditions.
            </div>
          </motion.div>

          <motion.div 
            className="w-1/2 bg-[var(--color-bg-dark)] p-8 rounded-xl border border-white/10 flex flex-col"
            initial={{ opacity: 0, x: 50 }}
            animate={phase >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          >
            <div className="text-[1.2vw] text-[var(--color-primary)] font-mono mb-4 flex justify-between">
              <span>Hardware Connection</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[var(--color-success)]"></div> Virtual Adapter</span>
            </div>
            <div className="flex flex-col gap-2 font-mono text-[0.9vw] text-[var(--color-text-secondary)]">
              <div className="flex justify-between"><span>Status:</span> <span className="text-[var(--color-success)]">Connected</span></div>
              <div className="flex justify-between"><span>Heartbeat:</span> <span>12ms</span></div>
              <div className="flex justify-between"><span>Packets Tx:</span> <span>1,024</span></div>
              <div className="flex justify-between"><span>Boundary:</span> <span className="text-[var(--color-error)]">Simulation Only</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}