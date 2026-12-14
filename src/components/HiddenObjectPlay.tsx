import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Focus,
  Lightbulb,
  Pause,
  Play,
  Puzzle,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DistrictSpec, SCENE_HEIGHT, SCENE_WIDTH } from '../game/catalog';
import { drawDistrictScene, drawHiddenItemCanvas } from '../game/sceneCanvas';
import { soundFx } from '../game/sound';

interface HiddenObjectPlayProps {
  district: DistrictSpec;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
  onOpenPuzzle: () => void;
  onRunCompleted: (stars: number, score: number, elapsedSeconds: number, goldenFound: boolean) => void;
}

interface TapRipple {
  x: number;
  y: number;
  hit: boolean;
  expiresAt: number;
}

export const HiddenObjectPlay: React.FC<HiddenObjectPlayProps> = ({
  district,
  soundEnabled,
  onToggleSound,
  onBack,
  onOpenPuzzle,
  onRunCompleted,
}) => {
  const primaryItems = useMemo(() => district.items.filter((i) => !i.isGoldenBonus), [district]);
  const goldenItem = useMemo(() => district.items.find((i) => i.isGoldenBonus) ?? null, [district]);

  const [roundKey, setRoundKey] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(district.timeLimitSeconds);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [hintedId, setHintedId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVictory, setIsVictory] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastFindRef = useRef<number>(0);
  const rippleRef = useRef<TapRipple | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number; moved: boolean }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  const activeTargets = useMemo(
    () => primaryItems.filter((item) => !foundIds.includes(item.id)).slice(0, 4),
    [primaryItems, foundIds]
  );

  const goldenFound = goldenItem ? foundIds.includes(goldenItem.id) : false;

  const resetRound = useCallback(() => {
    setRoundKey((k) => k + 1);
    setFoundIds([]);
    setTimeLeft(district.timeLimitSeconds);
    setScore(0);
    setCombo(1);
    setHintsLeft(3);
    setHintedId(null);
    setIsPaused(false);
    setIsVictory(false);
    setIsGameOver(false);
    setBanner(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    lastFindRef.current = 0;
    rippleRef.current = null;
  }, [district.timeLimitSeconds]);

  useEffect(() => {
    resetRound();
  }, [district.id, resetRound]);

  // Countdown timer
  useEffect(() => {
    if (isPaused || isVictory || isGameOver) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsGameOver(true);
          soundFx.playMiss();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPaused, isVictory, isGameOver, roundKey]);

  // Clear banner after 1.8s
  useEffect(() => {
    if (!banner) return;
    const t = window.setTimeout(() => setBanner(null), 1800);
    return () => window.clearTimeout(t);
  }, [banner]);

  const computeTransform = useCallback(
    (width: number, height: number, targetZoom = zoom, targetPan = pan) => {
      const baseScale = Math.min(width / SCENE_WIDTH, height / SCENE_HEIGHT);
      const totalScale = baseScale * targetZoom;
      const originX = (width - SCENE_WIDTH * totalScale) / 2 + targetPan.x;
      const originY = (height - SCENE_HEIGHT * totalScale) / 2 + targetPan.y;
      return { totalScale, originX, originY };
    },
    [zoom, pan]
  );

  const clampPan = useCallback((nx: number, ny: number, targetZoom: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const w = rect?.width ?? 800;
    const h = rect?.height ?? 520;
    const baseScale = Math.min(w / SCENE_WIDTH, h / SCENE_HEIGHT);
    const totalScale = baseScale * targetZoom;
    const maxX = Math.max(0, (SCENE_WIDTH * totalScale - w) / 2) + 70;
    const maxY = Math.max(0, (SCENE_HEIGHT * totalScale - h) / 2) + 70;
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  }, []);

  // Animation loop for canvas rendering (hint pulse & tap ripples)
  useEffect(() => {
    let raf = 0;
    const render = (now: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const targetW = Math.max(1, Math.floor(rect.width * dpr));
        const targetH = Math.max(1, Math.floor(rect.height * dpr));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(0, 0, rect.width, rect.height);

          const { totalScale, originX, originY } = computeTransform(rect.width, rect.height);
          ctx.translate(originX, originY);
          ctx.scale(totalScale, totalScale);

          drawDistrictScene(ctx, district.theme);

          const pulsePhase = (now % 1000) / 1000;
          for (const item of district.items) {
            drawHiddenItemCanvas(
              ctx,
              item,
              foundIds.includes(item.id),
              hintedId === item.id,
              pulsePhase
            );
          }

          if (rippleRef.current && rippleRef.current.expiresAt > now) {
            ctx.strokeStyle = rippleRef.current.hit ? '#10B981' : '#EF4444';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(rippleRef.current.x, rippleRef.current.y, 34, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.restore();
        }
      }
      raf = window.requestAnimationFrame(render);
    };
    raf = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(raf);
  }, [district, foundIds, hintedId, computeTransform]);

  const handleSceneTap = (clientX: number, clientY: number) => {
    if (isPaused || isVictory || isGameOver) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const { totalScale, originX, originY } = computeTransform(rect.width, rect.height);
    const worldX = (localX - originX) / totalScale;
    const worldY = (localY - originY) / totalScale;
    if (worldX < 0 || worldX > SCENE_WIDTH || worldY < 0 || worldY > SCENE_HEIGHT) return;

    const clickable = [...activeTargets, ...(goldenItem && !foundIds.includes(goldenItem.id) ? [goldenItem] : [])];
    const hit = clickable.find((item) => {
      const dist = Math.hypot(worldX - item.x, worldY - item.y);
      return dist <= (item.hitRadius ?? 44);
    });

    if (hit) {
      const nextFound = [...foundIds, hit.id];
      setFoundIds(nextFound);
      if (hintedId === hit.id) setHintedId(null);

      const now = Date.now();
      const nextCombo = now - lastFindRef.current <= 6500 ? Math.min(4, combo + 1) : 1;
      lastFindRef.current = now;
      setCombo(nextCombo);

      const gained = hit.isGoldenBonus ? 300 : 100 * nextCombo;
      const nextScore = score + gained;
      setScore(nextScore);
      rippleRef.current = { x: hit.x, y: hit.y, hit: true, expiresAt: performance.now() + 450 };

      if (hit.isGoldenBonus) {
        soundFx.playGolden();
        setBanner(`Golden Stamp! +${gained}`);
      } else {
        soundFx.playFind();
        setBanner(nextCombo > 1 ? `${hit.name} · x${nextCombo} (+${gained})` : `${hit.name} (+${gained})`);
      }

      const allPrimaryDone = primaryItems.every((i) => nextFound.includes(i.id));
      if (allPrimaryDone) {
        const finalScore = nextScore + timeLeft * 5;
        setScore(finalScore);
        const stars =
          timeLeft >= district.timeLimitSeconds * 0.5
            ? 3
            : timeLeft >= district.timeLimitSeconds * 0.25
              ? 2
              : 1;
        setIsVictory(true);
        soundFx.playWin();
        onRunCompleted(
          stars,
          finalScore,
          district.timeLimitSeconds - timeLeft,
          goldenItem ? nextFound.includes(goldenItem.id) : false
        );
      }
    } else {
      setTimeLeft((prev) => Math.max(0, prev - 5));
      setCombo(1);
      setBanner('Missed! -5s');
      soundFx.playMiss();
      rippleRef.current = { x: worldX, y: worldY, hit: false, expiresAt: performance.now() + 450 };
    }
  };

  const triggerHint = () => {
    if (hintsLeft <= 0 || activeTargets.length === 0 || isPaused || isVictory || isGameOver) return;
    const target = activeTargets[0];
    setHintedId(target.id);
    setHintsLeft((h) => h - 1);
    soundFx.playHint();
    const centered = clampPan((SCENE_WIDTH / 2 - target.x) * 0.5, (SCENE_HEIGHT / 2 - target.y) * 0.5, zoom);
    setPan(centered);
  };

  const foundPrimaryCount = primaryItems.filter((i) => foundIds.includes(i.id)).length;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const earnedStars =
    timeLeft >= district.timeLimitSeconds * 0.5
      ? 3
      : timeLeft >= district.timeLimitSeconds * 0.25
        ? 2
        : 1;

  return (
    <div className="bg-[#0E293B] text-white rounded-2xl overflow-hidden border border-[#1E3A52] shadow-sm flex flex-col">
      {/* Top Game HUD */}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 bg-[#0E293B] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors shrink-0"
            aria-label="Back to itinerary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold truncate">{district.title}</h2>
            <p className="text-xs text-sky-200 font-mono-tabular">
              {foundPrimaryCount}/{primaryItems.length} found · {score} pts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`font-mono-tabular text-sm font-semibold px-2 py-1 rounded-md ${
              timeLeft <= 25 ? 'text-rose-200 bg-rose-950/60' : 'text-amber-200 bg-white/10'
            }`}
          >
            {mins}:{secs.toString().padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
            aria-label={isPaused ? 'Resume game' : 'Pause game'}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Interactive Pan/Zoom Canvas */}
      <div
        ref={containerRef}
        className="relative w-full h-[360px] sm:h-[440px] bg-slate-950 select-none overflow-hidden touch-none cursor-crosshair"
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startY: e.clientY,
            origX: pan.x,
            origY: pan.y,
            moved: false,
          };
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.startX;
          const dy = e.clientY - dragRef.current.startY;
          if (Math.hypot(dx, dy) > 6) {
            dragRef.current.moved = true;
            setPan(clampPan(dragRef.current.origX + dx, dragRef.current.origY + dy, zoom));
          }
        }}
        onPointerUp={(e) => {
          const wasMoved = dragRef.current.moved;
          dragRef.current.active = false;
          if (!wasMoved) {
            handleSceneTap(e.clientX, e.clientY);
          }
        }}
        onWheel={(e) => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.25 : -0.25;
          const nextZoom = Math.max(1, Math.min(2.8, zoom + delta));
          setZoom(nextZoom);
          setPan((p) => clampPan(p.x, p.y, nextZoom));
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Zoom Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((z) => Math.min(2.8, z + 0.4));
            }}
            className="w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/15"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = Math.max(1, zoom - 0.4);
              setZoom(next);
              setPan((p) => clampPan(p.x, p.y, next));
            }}
            className="w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/15"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/15"
            aria-label="Reset zoom"
          >
            <Focus className="w-4 h-4" />
          </button>
        </div>

        {/* Transient Hit/Miss Toast */}
        {banner && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-slate-900/90 text-white text-xs font-medium px-3.5 py-2 rounded-lg border border-white/15 pointer-events-none whitespace-nowrap">
            {banner}
          </div>
        )}

        {/* Pause / Victory / Game Over Modal */}
        {(isPaused || isVictory || isGameOver) && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-5">
            <div className="w-full max-w-sm bg-white text-[#10212F] rounded-2xl p-6 shadow-xl border border-[#E2DDD2] text-center">
              {isVictory && (
                <>
                  <div className="flex justify-center gap-1.5 mb-3">
                    {[1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        className={`w-7 h-7 ${
                          i <= earnedStars ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-bold">District Complete</h3>
                  <p className="text-sm font-semibold text-[#0F766E] mt-1 font-mono-tabular">
                    Final Score: {score} {goldenFound ? '· Golden Stamp Found' : ''}
                  </p>
                  <p className="text-sm text-[#526273] mt-3 leading-relaxed">{district.triviaFact}</p>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={onOpenPuzzle}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5E57] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Puzzle className="w-4 h-4" />
                      Play Stamp Puzzle
                    </button>
                    <button
                      type="button"
                      onClick={resetRound}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#E2DDD2] hover:bg-[#F6F4EE] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Replay Scene
                    </button>
                  </div>
                </>
              )}

              {isGameOver && !isVictory && (
                <>
                  <h3 className="font-display text-xl font-bold">Time Expired</h3>
                  <p className="text-sm text-[#526273] mt-2">
                    Zoom in or drag across the boardwalk to inspect props closely, or tap Hint when stuck.
                  </p>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={resetRound}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0E293B] text-white text-sm font-semibold whitespace-nowrap"
                    >
                      Try Again
                    </button>
                    <button
                      type="button"
                      onClick={onBack}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#E2DDD2] text-sm font-medium whitespace-nowrap"
                    >
                      Back to Itinerary
                    </button>
                  </div>
                </>
              )}

              {isPaused && !isVictory && !isGameOver && (
                <>
                  <h3 className="font-display text-xl font-bold">Game Paused</h3>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPaused(false)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0E293B] text-white text-sm font-semibold whitespace-nowrap"
                    >
                      Resume
                    </button>
                    <button
                      type="button"
                      onClick={resetRound}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#E2DDD2] text-sm font-medium whitespace-nowrap"
                    >
                      Restart Scene
                    </button>
                    <button
                      type="button"
                      onClick={onBack}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#E2DDD2] text-sm font-medium whitespace-nowrap"
                    >
                      Exit to Itinerary
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Thumb-Zone Target Checklist */}
      <div className="bg-white text-[#10212F] p-3.5 border-t border-[#E2DDD2]">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <p className="text-xs text-[#526273]">
            {goldenFound ? 'Find these objects · Golden Stamp collected' : 'Find these objects · Bonus: Golden Stamp'}
          </p>
          <button
            type="button"
            onClick={triggerHint}
            disabled={hintsLeft <= 0 || activeTargets.length === 0 || isPaused || isVictory || isGameOver}
            className="px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] disabled:opacity-45 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hint ({hintsLeft})
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {activeTargets.map((item) => (
            <div
              key={item.id}
              className={`px-3 py-2.5 rounded-xl border text-center text-xs font-semibold truncate ${
                hintedId === item.id
                  ? 'bg-amber-50 border-amber-500 text-amber-900'
                  : 'bg-[#F6F4EE] border-[#E2DDD2] text-[#10212F]'
              }`}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
