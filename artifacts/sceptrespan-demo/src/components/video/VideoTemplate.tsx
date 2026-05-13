import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

export const SCENE_DURATIONS: Record<string, number> = {
  landing: 5000,
  led: 7000,
  servo: 7000,
  hardware: 6000,
  outro: 5000,
};

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  landing: Scene1,
  led: Scene2,
  servo: Scene3,
  hardware: Scene4,
  outro: Scene5,
};

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-[var(--color-bg-dark)] font-display text-[var(--color-text-primary)]"
    >
      {/* Persistent background — lives outside AnimatePresence */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[100px] opacity-20"
          style={{ background: 'var(--color-primary)' }}
          animate={{ x: ['0%', '10%', '0%'], y: ['0%', '5%', '0%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full blur-[120px] opacity-10"
          style={{ background: 'var(--color-secondary)' }}
          animate={{ x: ['0%', '-10%', '0%'], y: ['0%', '-5%', '0%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Persistent accent line that travels with the scene */}
        <motion.div
          className="absolute h-[2px] bg-[var(--color-primary)] opacity-60"
          animate={{
            left: ['8%', '55%', '12%', '38%', '20%'][sceneIndex] ?? '8%',
            width: ['35%', '25%', '40%', '30%', '45%'][sceneIndex] ?? '35%',
            top: ['15%', '82%', '50%', '25%', '70%'][sceneIndex] ?? '15%',
          }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <AnimatePresence mode="sync">
        {SceneComponent && <SceneComponent key={currentSceneKey} />}
      </AnimatePresence>
    </div>
  );
}
