import { useState } from 'react';
import { CheckCircle2, Lock, MapPin, Play, Puzzle, Star } from 'lucide-react';
import {
  DISTRICTS,
  DistrictProgress,
  loadProgressMap,
  saveProgressMap,
} from './game/catalog';
import { soundFx } from './game/sound';
import { AndroidBuildView } from './components/AndroidBuildView';
import { HiddenObjectPlay } from './components/HiddenObjectPlay';
import { PassportView } from './components/PassportView';
import { SlidingPuzzle } from './components/SlidingPuzzle';

type ActiveTab = 'itinerary' | 'passport' | 'android';
type PlayMode =
  | { kind: 'browse' }
  | { kind: 'scene'; districtId: string }
  | { kind: 'puzzle'; districtId: string };

export default function App() {
  const [tab, setTab] = useState<ActiveTab>('itinerary');
  const [playMode, setPlayMode] = useState<PlayMode>({ kind: 'browse' });
  const [progressMap, setProgressMap] = useState<Record<string, DistrictProgress>>(() =>
    loadProgressMap()
  );
  const [soundEnabled, setSoundEnabled] = useState(true);

  const totalStars = Object.values(progressMap).reduce((sum, item) => sum + item.stars, 0);
  const maxStars = DISTRICTS.length * 3;
  const stampsEarned = Object.values(progressMap).filter((item) => item.stampEarned).length;

  const nextPlayableDistrict =
    DISTRICTS.find((d, idx) => {
      const unlocked = idx === 0 || progressMap[DISTRICTS[idx - 1].id]?.completed;
      return unlocked && !progressMap[d.id]?.completed;
    }) ?? DISTRICTS[0];

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.enabled = next;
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
    playMode.kind === 'browse'
      ? nextPlayableDistrict
      : DISTRICTS.find((d) => d.id === playMode.districtId) ?? DISTRICTS[0];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#10212F]">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-[#F6F4EE]/95 backdrop-blur-sm border-b border-[#E2DDD2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setTab('itinerary');
              setPlayMode({ kind: 'browse' });
            }}
            className="font-display text-lg font-bold tracking-tight text-[#0E293B] whitespace-nowrap shrink-0 text-left"
          >
            Big City Adventures: Mobile Edition
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526273]">
            <button
              type="button"
              onClick={() => {
                setTab('itinerary');
                setPlayMode({ kind: 'browse' });
              }}
              className={`hover:text-[#10212F] transition-colors whitespace-nowrap shrink-0 ${
                tab === 'itinerary' ? 'text-[#0E293B] underline underline-offset-8' : ''
              }`}
            >
              Itinerary
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('passport');
                setPlayMode({ kind: 'browse' });
              }}
              className={`hover:text-[#10212F] transition-colors whitespace-nowrap shrink-0 ${
                tab === 'passport' ? 'text-[#0E293B] underline underline-offset-8' : ''
              }`}
            >
              Passport
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('android');
                setPlayMode({ kind: 'browse' });
              }}
              className={`hover:text-[#10212F] transition-colors whitespace-nowrap shrink-0 ${
                tab === 'android' ? 'text-[#0E293B] underline underline-offset-8' : ''
              }`}
            >
              Android Build
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              setTab('itinerary');
              setPlayMode({ kind: 'scene', districtId: nextPlayableDistrict.id });
            }}
            className="px-4 py-2 rounded-lg bg-[#0E293B] hover:bg-[#163B54] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Play Next Stop
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Mobile Tab Switcher */}
        <div className="flex md:hidden items-center gap-1 p-1 bg-[#EAE5D9] rounded-xl mb-5">
          {(['itinerary', 'passport', 'android'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setTab(key);
                setPlayMode({ kind: 'browse' });
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg capitalize transition-colors whitespace-nowrap ${
                tab === key ? 'bg-white text-[#10212F] shadow-xs' : 'text-[#526273]'
              }`}
            >
              {key === 'android' ? 'Android APK' : key}
            </button>
          ))}
        </div>

        {playMode.kind === 'scene' && (
          <HiddenObjectPlay
            district={activeDistrict}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onBack={() => setPlayMode({ kind: 'browse' })}
            onOpenPuzzle={() => setPlayMode({ kind: 'puzzle', districtId: activeDistrict.id })}
            onRunCompleted={(stars, score, elapsed, goldenFound) =>
              handleRunCompleted(activeDistrict.id, stars, score, elapsed, goldenFound)
            }
          />
        )}

        {playMode.kind === 'puzzle' && (
          <SlidingPuzzle
            district={activeDistrict}
            onBack={() => setPlayMode({ kind: 'browse' })}
            onStampEarned={() => handleStampEarned(activeDistrict.id)}
          />
        )}

        {playMode.kind === 'browse' && tab === 'passport' && (
          <PassportView progressMap={progressMap} onResetProgress={handleResetProgress} />
        )}

        {playMode.kind === 'browse' && tab === 'android' && <AndroidBuildView />}

        {playMode.kind === 'browse' && tab === 'itinerary' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left Intro & Tour Progress */}
            <div className="lg:col-span-5 bg-[#0E293B] text-white rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-medium text-amber-200">
                Original Hidden-Object Tour · Native Android + Web Preview
              </p>
              <h1 className="font-display text-3xl font-bold mt-2 leading-tight">
                Explore four coastal districts and stamp your passport.
              </h1>
              <p className="text-sm text-sky-100/90 mt-3 leading-relaxed">
                Search illustrated waterfront scenes for hidden keepsakes, uncover bonus Golden
                Postcard Stamps, and unlock sliding tile puzzles in both the native Android Kotlin
                app and this interactive browser preview.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="p-3.5 rounded-xl bg-white/10">
                  <div className="text-xs text-sky-200">Stars Earned</div>
                  <div className="font-display text-2xl font-bold mt-0.5 font-mono-tabular">
                    {totalStars} / {maxStars}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10">
                  <div className="text-xs text-sky-200">Passport Stamps</div>
                  <div className="font-display text-2xl font-bold mt-0.5 font-mono-tabular">
                    {stampsEarned} / {DISTRICTS.length}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPlayMode({ kind: 'scene', districtId: nextPlayableDistrict.id })
                  }
                  className="px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  Start {nextPlayableDistrict.title}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('android')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  GitHub APK Guide
                </button>
              </div>
            </div>

            {/* Right District Itinerary List */}
            <div className="lg:col-span-7 space-y-4">
              {DISTRICTS.map((district, idx) => {
                const p = progressMap[district.id];
                const unlocked = idx === 0 || progressMap[DISTRICTS[idx - 1].id]?.completed;

                return (
                  <div
                    key={district.id}
                    className="bg-white rounded-2xl border border-[#E2DDD2] p-5 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: unlocked ? `${district.accentColor}1F` : '#E2E8F0',
                            color: unlocked ? district.accentColor : '#526273',
                          }}
                        >
                          {unlocked ? <MapPin className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-base font-semibold text-[#10212F] truncate">
                            {district.orderIndex + 1}. {district.title}
                          </h2>
                          <p className="text-sm text-[#526273] truncate">{district.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= (p?.stars ?? 0)
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {!unlocked ? (
                      <p className="text-sm text-[#526273] mt-3">
                        Complete the previous district to unlock this stop.
                      </p>
                    ) : (
                      <div className="mt-4">
                        {p?.completed && (
                          <div className="flex items-center gap-2 text-xs text-[#526273] mb-3 font-mono-tabular">
                            <span className="text-[#0E293B] font-semibold">
                              Best: {p.bestScore} pts
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`flex items-center gap-1 font-semibold ${
                                p.stampEarned ? 'text-[#0F766E]' : 'text-[#D97706]'
                              }`}
                            >
                              {p.stampEarned && <CheckCircle2 className="w-3.5 h-3.5" />}
                              {p.stampEarned ? 'Stamp Earned' : 'Stamp Available'}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setPlayMode({ kind: 'scene', districtId: district.id })
                            }
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[#0E293B] hover:bg-[#163B54] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                          >
                            <Play className="w-4 h-4" />
                            {p?.completed ? 'Replay Hunt' : 'Explore Scene'}
                          </button>

                          {p?.completed && (
                            <button
                              type="button"
                              onClick={() =>
                                setPlayMode({ kind: 'puzzle', districtId: district.id })
                              }
                              className="py-2.5 px-4 rounded-xl border border-[#E2DDD2] hover:bg-[#F6F4EE] text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap"
                            >
                              <Puzzle className="w-4 h-4" />
                              Puzzle
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
