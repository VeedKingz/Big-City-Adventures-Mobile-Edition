import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lock,
  MapPin,
  Play,
  Puzzle,
  RotateCw,
  Smartphone,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DISTRICTS,
  DistrictProgress,
  SCENE_HEIGHT,
  SCENE_WIDTH,
  loadProgressMap,
  saveProgressMap,
} from './game/catalog';
import { drawDistrictScene } from './game/sceneCanvas';
import { soundFx } from './game/sound';
import { AndroidBuildView } from './components/AndroidBuildView';
import { HiddenObjectPlay } from './components/HiddenObjectPlay';
import { PassportView } from './components/PassportView';
import { SlidingPuzzle } from './components/SlidingPuzzle';

type ScreenState =
  | { kind: 'title' }
  | { kind: 'district_select' }
  | { kind: 'scene'; districtId: string }
  | { kind: 'puzzle'; districtId: string }
  | { kind: 'passport' }
  | { kind: 'android_build' };

const GAME_LOGO_URL = '/assets/aistudio/1797222887647_128d302a.jpg';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>({ kind: 'title' });
  const [progressMap, setProgressMap] = useState<Record<string, DistrictProgress>>(() =>
    loadProgressMap()
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const backdropCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const totalStars = Object.values(progressMap).reduce((sum, item) => sum + item.stars, 0);
  const maxStars = DISTRICTS.length * 3;
  const stampsEarned = Object.values(progressMap).filter((item) => item.stampEarned).length;

  const nextPlayableDistrict =
    DISTRICTS.find((d, idx) => {
      const unlocked = idx === 0 || progressMap[DISTRICTS[idx - 1].id]?.stampEarned;
      return unlocked && !progressMap[d.id]?.stampEarned;
    }) ?? DISTRICTS[0];
  const nextNeedsPuzzle =
    Boolean(progressMap[nextPlayableDistrict.id]?.completed) &&
    !progressMap[nextPlayableDistrict.id]?.stampEarned;

  // Switch between Menu and Game peaceful background tracks
  useEffect(() => {
    const track = screen.kind === 'scene' || screen.kind === 'puzzle' ? 'game' : 'menu';
    soundFx.playMusic(track);
  }, [screen.kind]);

  // Unlock Web audio on first pointer interaction
  useEffect(() => {
    const unlock = () => {
      const track = screen.kind === 'scene' || screen.kind === 'puzzle' ? 'game' : 'menu';
      soundFx.unlockAndSyncMusic(track);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, [screen.kind]);

  // Render illustrated harbour sunset canvas behind the main menu
  useEffect(() => {
    if (screen.kind !== 'title' && screen.kind !== 'district_select') return;
    const canvas = backdropCanvasRef.current;
    if (!canvas) return;
    canvas.width = SCENE_WIDTH;
    canvas.height = SCENE_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawDistrictScene(ctx, 'HARBOUR_SAILS');
    }
  }, [screen.kind]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setEnabled(next);
  };

  const handleRunCompleted = (
    districtId: string,
    stars: number,
    score: number,
    elapsedSeconds: number,
    goldenFound: boolean
  ) => {
    setProgressMap((prev) => {
      const cur = prev[districtId] ?? {
        completed: false,
        stars: 0,
        bestScore: 0,
        bestTimeSeconds: 0,
        goldenFound: false,
        stampEarned: false,
      };
      const updated: Record<string, DistrictProgress> = {
        ...prev,
        [districtId]: {
          ...cur,
          completed: true,
          stars: Math.max(cur.stars, stars),
          bestScore: Math.max(cur.bestScore, score),
          bestTimeSeconds:
            cur.bestTimeSeconds === 0
              ? elapsedSeconds
              : Math.min(cur.bestTimeSeconds, elapsedSeconds),
          goldenFound: cur.goldenFound || goldenFound,
        },
      };
      saveProgressMap(updated);
      return updated;
    });
  };

  const handleStampEarned = (districtId: string) => {
    setProgressMap((prev) => {
      const cur = prev[districtId];
      if (!cur) return prev;
      const updated: Record<string, DistrictProgress> = {
        ...prev,
        [districtId]: { ...cur, stampEarned: true },
      };
      saveProgressMap(updated);
      return updated;
    });
  };

  const handleResetProgress = () => {
    const reset: Record<string, DistrictProgress> = {};
    for (const d of DISTRICTS) {
      reset[d.id] = {
        completed: false,
        stars: 0,
        bestScore: 0,
        bestTimeSeconds: 0,
        goldenFound: false,
        stampEarned: false,
      };
    }
    saveProgressMap(reset);
    setProgressMap(reset);
  };

  const activeDistrict =
    screen.kind === 'scene' || screen.kind === 'puzzle'
      ? DISTRICTS.find((d) => d.id === screen.districtId) ?? DISTRICTS[0]
      : nextPlayableDistrict;

  return (
    <div className="min-h-screen w-full bg-[#091B28] flex items-center justify-center p-2 sm:p-4 select-none">
      {/* Portrait Orientation Lock Notice for Mobile Vertical View */}
      <div className="fixed inset-0 z-50 bg-[#091B28] text-white hidden max-md:portrait:flex flex-col items-center justify-center p-6 text-center">
        <RotateCw className="w-12 h-12 text-amber-400 mb-4" />
        <h1 className="font-display text-2xl font-bold">Rotate to Horizontal View</h1>
        <p className="text-sm text-sky-200 mt-2 max-w-xs">
          Big City Adventures: Mobile Edition is designed for landscape play. Turn your device sideways to begin.
        </p>
      </div>

      {/* Horizontal 16:9 Game Stage */}
      <div className="w-full max-w-[1160px] aspect-video max-h-[92vh] rounded-2xl overflow-hidden border-2 border-[#D97706]/80 shadow-2xl relative bg-[#0E293B]">
        {screen.kind === 'title' && (
          <div className="relative w-full h-full flex items-center justify-between px-6 sm:px-10 py-6 gap-8">
            {/* Illustrated Backdrop + Warm Evening Tint */}
            <canvas
              ref={backdropCanvasRef}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(105deg, rgba(9,27,40,0.88) 0%, rgba(14,41,59,0.72) 55%, rgba(30,27,75,0.86) 100%)',
              }}
            />

            {/* Left: Framed Official Game Logo */}
            <div className="relative z-10 flex-1 h-full flex items-center justify-center">
              <div className="h-[88%] aspect-square rounded-2xl overflow-hidden border-[3px] border-[#F59E0B] shadow-2xl bg-[#0E293B]">
                <img
                  src={GAME_LOGO_URL}
                  alt="Big City Adventures: Mobile Edition"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: Tactile Game Main Menu Panel */}
            <div className="relative z-10 flex-1 max-w-[440px] h-[88%] bg-[#FAF5E8]/95 rounded-2xl border-2 border-[#D97706] shadow-2xl p-6 flex flex-col justify-between text-[#10212F]">
              <div>
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#9A3412]">
                  Main Menu
                </p>
                <h1 className="font-display text-2xl font-bold text-[#0E293B] mt-0.5">
                  Ready for Departure
                </h1>
                <p className="text-xs text-[#526273] mt-1 font-mono-tabular">
                  {nextNeedsPuzzle
                    ? `Next: ${nextPlayableDistrict.title} Puzzle`
                    : `Next: ${nextPlayableDistrict.title}`}{' '}
                  · Stars {totalStars}/{maxStars} · Stamps {stampsEarned}/{DISTRICTS.length}
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setScreen({
                      kind: nextNeedsPuzzle ? 'puzzle' : 'scene',
                      districtId: nextPlayableDistrict.id,
                    })
                  }
                  className="w-full py-3 px-5 rounded-xl bg-gradient-to-b from-[#DC2626] to-[#991B1B] hover:from-[#EF4444] hover:to-[#B91C1C] text-white font-bold text-base shadow-md border border-amber-300/40 flex items-center justify-center gap-2.5 transition-transform active:scale-[0.99] whitespace-nowrap"
                >
                  <Play className="w-5 h-5 fill-white" />
                  {nextNeedsPuzzle ? 'PLAY STAMP PUZZLE' : 'PLAY ADVENTURE'}
                </button>

                <button
                  type="button"
                  onClick={() => setScreen({ kind: 'district_select' })}
                  className="w-full py-2.5 px-5 rounded-xl bg-[#0E293B] hover:bg-[#163B54] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-amber-300" />
                  SELECT DISTRICT
                </button>

                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setScreen({ kind: 'passport' })}
                    className="py-2.5 px-2 rounded-xl bg-white hover:bg-amber-50 border border-[#D97706]/40 text-xs font-semibold text-[#0E293B] flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#0F766E]" />
                    Passport
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSound}
                    className="py-2.5 px-2 rounded-xl bg-white hover:bg-amber-50 border border-[#D97706]/40 text-xs font-semibold text-[#0E293B] flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5 text-[#0E293B]" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-[#526273]" />
                    )}
                    {soundEnabled ? 'Sound' : 'Muted'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen({ kind: 'android_build' })}
                    className="py-2.5 px-2 rounded-xl bg-white hover:bg-amber-50 border border-[#D97706]/40 text-xs font-semibold text-[#0E293B] flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#D97706]" />
                    APK Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {screen.kind === 'district_select' && (
          <div className="relative w-full h-full flex flex-col justify-between p-6">
            <canvas
              ref={backdropCanvasRef}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#091B28]/85" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScreen({ kind: 'title' })}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                  aria-label="Back to main menu"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Select City District
                  </h2>
                  <p className="text-xs text-amber-200 font-mono-tabular">
                    Stars {totalStars}/{maxStars} · Stamps {stampsEarned}/{DISTRICTS.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal 4-Card District Carousel */}
            <div className="relative z-10 grid grid-cols-4 gap-3.5 flex-1 mt-5">
              {DISTRICTS.map((district, idx) => {
                const p = progressMap[district.id];
                const unlocked = idx === 0 || progressMap[DISTRICTS[idx - 1].id]?.stampEarned;

                return (
                  <div
                    key={district.id}
                    className={`rounded-2xl p-4 flex flex-col justify-between border-2 ${
                      unlocked
                        ? 'bg-[#FAF5E8] border-[#F59E0B] text-[#10212F]'
                        : 'bg-slate-900/80 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase text-[#B45309]">
                          Stop {district.orderIndex + 1}
                        </span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                s <= (p?.stars ?? 0)
                                  ? 'text-amber-500 fill-amber-500'
                                  : 'text-slate-400/50'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <h3 className="font-display text-base font-bold mt-2 leading-snug">
                        {district.title}
                      </h3>
                      <p
                        className={`text-xs mt-0.5 ${
                          unlocked ? 'text-[#526273]' : 'text-slate-400'
                        }`}
                      >
                        {district.subtitle}
                      </p>
                    </div>

                    {!unlocked ? (
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Lock className="w-3.5 h-3.5" />
                        Complete Stop {idx} puzzle
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {p?.completed && (
                          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#0E293B]">
                            <span>Best {p.bestScore}</span>
                            {p.stampEarned && (
                              <span className="flex items-center gap-1 text-[#0F766E] font-semibold">
                                <CheckCircle2 className="w-3 h-3" />
                                Stamped
                              </span>
                            )}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setScreen({ kind: 'scene', districtId: district.id })
                          }
                          className="w-full py-2 px-3 rounded-xl bg-[#0E293B] hover:bg-[#163B54] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5" />
                          {p?.completed ? 'Replay' : 'Explore'}
                        </button>
                        {p?.completed && (
                          <button
                            type="button"
                            onClick={() =>
                              setScreen({ kind: 'puzzle', districtId: district.id })
                            }
                            className="w-full py-1.5 px-3 rounded-xl border border-[#D97706]/50 bg-white hover:bg-amber-50 text-[#0E293B] text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                          >
                            <Puzzle className="w-3.5 h-3.5" />
                            Puzzle
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {screen.kind === 'scene' && (
          <HiddenObjectPlay
            district={activeDistrict}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onBack={() => setScreen({ kind: 'title' })}
            onOpenPuzzle={() => setScreen({ kind: 'puzzle', districtId: activeDistrict.id })}
            onRunCompleted={(stars, score, elapsed, goldenFound) =>
              handleRunCompleted(activeDistrict.id, stars, score, elapsed, goldenFound)
            }
          />
        )}

        {screen.kind === 'puzzle' && (
          <SlidingPuzzle
            district={activeDistrict}
            onBack={() => setScreen({ kind: 'title' })}
            onStampEarned={() => handleStampEarned(activeDistrict.id)}
          />
        )}

        {screen.kind === 'passport' && (
          <PassportView
            progressMap={progressMap}
            onBack={() => setScreen({ kind: 'title' })}
            onResetProgress={handleResetProgress}
          />
        )}

        {screen.kind === 'android_build' && (
          <AndroidBuildView onBack={() => setScreen({ kind: 'title' })} />
        )}
      </div>
    </div>
  );
}
