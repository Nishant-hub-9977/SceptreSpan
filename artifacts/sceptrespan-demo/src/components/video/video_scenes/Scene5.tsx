import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sceneTransitions } from '@/lib/video/animations';

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center"
      {...sceneTransitions.zoomThrough}
    >
      <motion.div 
        className="w-[60vw] bg-[var(--color-bg-muted)] p-6 rounded-xl border border-white/10 mb-12 flex flex-col text-left font-mono text-[0.8vw] text-[var(--color-text-secondary)] shadow-2xl relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: -20 }}
        animate={phase >= 1 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-bg-muted)] pointer-events-none"></div>
        <div className="text-[var(--color-primary)] mb-2">{'// Audit Trail Excerpt'}</div>
        <div>[14:02:11] OPERATOR auth success</div>
        <div>[14:02:15] CMD: &quot;Turn LED 1 on&quot; {'->'} PARSED</div>
        <div>[14:02:16] GOVERNANCE: APPROVED (Articles 1-6 pass)</div>
        <div>[14:02:16] SIMULATOR: LED_1 state {'->'} ON</div>
        <div className="text-[var(--color-error)]">[14:03:01] CMD: &quot;Activate real motor&quot; {'->'} BLOCKED</div>
        <div>[14:03:01] GOVERNANCE: FAILED (Article 6: Boundary)</div>
      </motion.div>

      <motion.div
        className="text-[2.5vw] font-bold leading-tight max-w-[70vw]"
        initial={{ opacity: 0, y: 30 }}
        animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        AI can assist physical operations <br/>
        <span className="text-[var(--color-primary)]">only when every action is governed, simulated, and auditable.</span>
      </motion.div>
    </motion.div>
  );
}
