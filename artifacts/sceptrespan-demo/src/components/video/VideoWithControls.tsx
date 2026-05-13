import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Repeat, Download, X } from 'lucide-react';
import VideoTemplate, { SCENE_DURATIONS } from './VideoTemplate';
import { useSceneControls } from './useSceneControls';

const PROGRESS_TICK_MS = 60;
const TOTAL_DURATION_MS = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);

// ── Types ──────────────────────────────────────────────────────────────────────

type RecordingPhase = 'idle' | 'waiting' | 'recording' | 'done' | 'error' | 'unavailable';

// ── ProgressSegments ──────────────────────────────────────────────────────────

function ProgressSegments({
  sceneKeys, activeIndex, activeDuration, tick, onJumpTo,
}: {
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  tick: number;
  onJumpTo: (index: number) => void;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setElapsed(0);
    const start = performance.now();
    const id = window.setInterval(() => {
      setElapsed(performance.now() - start);
    }, PROGRESS_TICK_MS);
    return () => window.clearInterval(id);
  }, [tick]);

  const progress = activeDuration > 0 ? Math.min(1, elapsed / activeDuration) : 0;

  return (
    <div className="flex-1 flex items-center gap-1.5">
      {sceneKeys.map((key, i) => {
        const isActive = i === activeIndex;
        const fill = isActive ? progress * 100 : 0;
        return (
          <button
            key={key}
            onClick={() => onJumpTo(i)}
            className="flex-1 h-3 bg-white/20 rounded-full overflow-hidden cursor-pointer hover:h-4 hover:bg-white/25 transition-all relative min-h-[12px]"
            aria-label={`Jump to scene ${i + 1}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <div
              className="absolute inset-y-0 left-0 bg-white/90 rounded-full transition-[width] duration-100"
              style={{ width: `${fill}%` }}
            />
          </button>
        );
      })}
    </div>
  );
}

// ── RecordingProgress ─────────────────────────────────────────────────────────

function RecordingProgress({
  phase, progress, onCancel,
}: {
  phase: RecordingPhase;
  progress: number;
  onCancel: () => void;
}) {
  const pct = Math.round(progress * 100);
  const secs = Math.round((1 - progress) * TOTAL_DURATION_MS / 1000);

  const messages: Record<RecordingPhase, string> = {
    idle: '',
    waiting: 'Select this browser tab in the screen-share prompt…',
    recording: `Recording — ${secs}s remaining`,
    done: 'Download ready — check your downloads folder',
    error: 'Recording failed — please try again',
    unavailable: 'Screen capture is not supported in this browser',
  };

  if (phase === 'idle') return null;

  return (
    <div className="absolute bottom-full left-0 right-0 mb-2 mx-3 bg-black/80 backdrop-blur-sm rounded-xl border border-white/10 px-5 py-3 flex items-center gap-4">
      {phase === 'recording' && (
        <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-white/70 rounded-full transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
      <p className="text-white/70 text-xs font-mono shrink-0 flex-1">
        {messages[phase]}
      </p>
      {(phase === 'waiting' || phase === 'recording') && (
        <button
          onClick={onCancel}
          className="shrink-0 text-white/40 hover:text-white/80 transition-colors"
          aria-label="Cancel recording"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// ── ControlBar ────────────────────────────────────────────────────────────────

interface ControlBarProps {
  visible: boolean;
  collapsed: boolean;
  locked: boolean;
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  tick: number;
  recordingPhase: RecordingPhase;
  onToggleLock: () => void;
  onJumpTo: (index: number) => void;
  onToggleCollapsed: () => void;
  onDownload: () => void;
}

function ControlBar({
  visible, collapsed, locked, sceneKeys, activeIndex, activeDuration, tick,
  recordingPhase, onToggleLock, onJumpTo, onToggleCollapsed, onDownload,
}: ControlBarProps) {
  const downloadBusy = recordingPhase === 'waiting' || recordingPhase === 'recording';

  return (
    <div
      className={`flex items-center gap-3 bg-black/50 backdrop-blur-sm px-5 py-4 transition-all duration-200 ease-out ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <button
        onClick={onToggleLock}
        className={`w-14 h-14 flex items-center justify-center transition-colors rounded-lg shrink-0 ${
          locked
            ? 'text-white bg-white/15 hover:bg-white/25'
            : 'text-white/60 hover:text-white hover:bg-white/10'
        }`}
        title={locked ? 'Loop current scene: on' : 'Loop current scene: off'}
        aria-label={locked ? 'Loop current scene: on' : 'Loop current scene: off'}
        aria-pressed={locked}
      >
        <Repeat className="w-8 h-8" />
      </button>

      <div className="w-px self-stretch bg-white/15" aria-hidden="true" />

      <ProgressSegments
        sceneKeys={sceneKeys}
        activeIndex={activeIndex}
        activeDuration={activeDuration}
        tick={tick}
        onJumpTo={onJumpTo}
      />

      <div className="text-xl text-white/60 font-mono tabular-nums shrink-0">
        {activeIndex + 1}/{sceneKeys.length}
      </div>

      <div className="w-px self-stretch bg-white/15" aria-hidden="true" />

      <button
        onClick={onDownload}
        disabled={downloadBusy}
        className={`flex items-center gap-2 px-4 h-12 rounded-lg text-sm font-mono transition-colors shrink-0 border ${
          downloadBusy
            ? 'border-white/10 text-white/30 cursor-not-allowed'
            : 'border-white/20 text-white/70 hover:text-white hover:border-white/40 hover:bg-white/10'
        }`}
        title="Download video"
        aria-label="Download video"
      >
        <Download className="w-5 h-5" />
        <span className="hidden sm:inline">Download</span>
      </button>

      <button
        onClick={onToggleCollapsed}
        className="w-14 h-14 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors rounded-lg shrink-0"
        title={collapsed ? 'Show controls' : 'Hide controls'}
        aria-label={collapsed ? 'Show controls' : 'Hide controls'}
        aria-expanded={!collapsed}
      >
        {collapsed ? <ChevronUp className="w-10 h-10" /> : <ChevronDown className="w-10 h-10" />}
      </button>
    </div>
  );
}

// ── VideoWithControls (main) ──────────────────────────────────────────────────

export default function VideoWithControls() {
  const isIframed = typeof window !== 'undefined' && window.self !== window.top;

  const {
    sceneKeys, activeIndex, locked, mountKey, tick,
    durations, activeDuration, onSceneChange, jumpTo, toggleLock,
  } = useSceneControls(SCENE_DURATIONS);

  const sensorRef = useRef<HTMLDivElement | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);

  // ── Recording state ────────────────────────────────────────────────────────
  const [recordingPhase, setRecordingPhase] = useState<RecordingPhase>('idle');
  const [recordingProgress, setRecordingProgress] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const originalStopRef = useRef<typeof window.stopRecording>(undefined);
  const isRecordingRef = useRef(false);

  // ── Cleanup recording on unmount ───────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
      streamRef.current?.getTracks().forEach(t => t.stop());
      if (originalStopRef.current !== undefined) {
        window.stopRecording = originalStopRef.current;
      }
    };
  }, []);

  const cancelRecording = useCallback(() => {
    isRecordingRef.current = false;
    if (progressIntervalRef.current) { clearInterval(progressIntervalRef.current); progressIntervalRef.current = null; }
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    streamRef.current?.getTracks().forEach(t => t.stop());
    recorderRef.current = null;
    streamRef.current = null;
    if (originalStopRef.current !== undefined) {
      window.stopRecording = originalStopRef.current;
      originalStopRef.current = undefined;
    }
    setRecordingPhase('idle');
    setRecordingProgress(0);
  }, []);

  const handleDownload = useCallback(async () => {
    if (recordingPhase !== 'idle') return;

    // Check browser support
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setRecordingPhase('unavailable');
      setTimeout(() => setRecordingPhase('idle'), 4000);
      return;
    }

    setRecordingPhase('waiting');
    setRecordingProgress(0);

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: false });
    } catch {
      // User cancelled or denied
      setRecordingPhase('idle');
      return;
    }

    streamRef.current = stream;

    const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
      .find(t => MediaRecorder.isTypeSupported(t)) ?? 'video/webm';

    const recorder = new MediaRecorder(stream, { mimeType });
    recorderRef.current = recorder;
    isRecordingRef.current = true;

    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

    recorder.onstop = () => {
      if (!isRecordingRef.current) return; // cancelled
      streamRef.current?.getTracks().forEach(t => t.stop());
      streamRef.current = null;
      recorderRef.current = null;
      if (progressIntervalRef.current) { clearInterval(progressIntervalRef.current); progressIntervalRef.current = null; }

      const blob = new Blob(chunks, { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sceptrespan-demo.webm';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 15_000);

      setRecordingPhase('done');
      setRecordingProgress(1);
      setTimeout(() => { setRecordingPhase('idle'); setRecordingProgress(0); }, 4000);

      // Restore original stopRecording
      if (originalStopRef.current !== undefined) {
        window.stopRecording = originalStopRef.current;
        originalStopRef.current = undefined;
      }
    };

    // Intercept window.stopRecording — fires when the first full video pass completes
    originalStopRef.current = window.stopRecording;
    window.stopRecording = () => {
      if (recorderRef.current?.state === 'recording') {
        recorderRef.current.stop();
      }
    };

    // If the user closes the capture stream early (e.g., stops sharing)
    stream.getVideoTracks()[0]?.addEventListener('ended', () => {
      if (isRecordingRef.current) cancelRecording();
    });

    recorder.start(200);
    setRecordingPhase('recording');

    // Progress ticker
    const startedAt = performance.now();
    progressIntervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setRecordingProgress(Math.min(0.99, elapsed / TOTAL_DURATION_MS));
    }, PROGRESS_TICK_MS);

    // Remount video from scene 0 with full SCENE_DURATIONS
    // (jumpTo increments mountKey, causing VideoTemplate to remount and start fresh)
    jumpTo(0);
  }, [recordingPhase, jumpTo, cancelRecording]);

  // ── Hover / tap sensor ─────────────────────────────────────────────────────
  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setHovering(true);
  }, []);
  const handlePointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setHovering(false);
  }, []);
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    if (collapsed) setTapPinned(true);
  }, [collapsed]);
  const handleToggleCollapsed = useCallback(() => {
    setCollapsed(c => {
      if (!c) { setHovering(false); setTapPinned(false); }
      return !c;
    });
  }, []);

  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      const sensor = sensorRef.current;
      if (sensor && !sensor.contains(e.target as Node)) setTapPinned(false);
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    return () => document.removeEventListener('pointerdown', onDocPointerDown);
  }, [collapsed, tapPinned]);

  const barVisible = !collapsed || hovering || tapPinned;

  // When not in an iframe (e.g. direct navigation), skip controls
  if (!isIframed) return <VideoTemplate />;

  // Use full SCENE_DURATIONS during recording so all scenes play
  const effectiveDurations = recordingPhase === 'recording' ? SCENE_DURATIONS : durations;

  return (
    <div className="relative w-full h-screen">
      <VideoTemplate
        key={mountKey}
        durations={effectiveDurations}
        loop
        onSceneChange={onSceneChange}
      />
      <div
        ref={sensorRef}
        className="absolute bottom-0 left-0 right-0 z-50 flex flex-col justify-end"
        style={{ height: '30%' }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
      >
        <div className="flex-1 w-full" aria-hidden="true" />

        <div className="relative">
          <RecordingProgress
            phase={recordingPhase}
            progress={recordingProgress}
            onCancel={cancelRecording}
          />
          <ControlBar
            visible={barVisible}
            collapsed={collapsed}
            locked={locked}
            sceneKeys={sceneKeys}
            activeIndex={activeIndex}
            activeDuration={activeDuration}
            tick={tick}
            recordingPhase={recordingPhase}
            onToggleLock={toggleLock}
            onJumpTo={jumpTo}
            onToggleCollapsed={handleToggleCollapsed}
            onDownload={handleDownload}
          />
        </div>
      </div>
    </div>
  );
}
