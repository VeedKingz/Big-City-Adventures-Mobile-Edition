import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Star } from 'lucide-react';
import { DISTRICTS, DistrictProgress } from '../game/catalog';

interface PassportViewProps {
  progressMap: Record<string, DistrictProgress>;
  onBack: () => void;
  onResetProgress: () => void;
}

export const PassportView: React.FC<PassportViewProps> = ({
  progressMap,
  onBack,
  onResetProgress,
}) => {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="w-full h-full bg-[#FAF5E8] text-[#10212F] p-5 flex flex-col justify-between overflow-y-auto">
      <div className="flex items-center justify-between gap-4 border-b border-[#D97706]/40 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-lg hover:bg-amber-900/10 flex items-center justify-center"
            aria-label="Back to main menu"
          >
            <ArrowLeft className="w-5 h-5 text-[#0E293B]" />
          </button>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0E293B]">Traveler&apos;s Passport</h2>
            <p className="text-xs text-[#526273]">
              Earn stars and solve postcard puzzles to collect every city stamp.
            </p>
          </div>
        </div>

        {!confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="px-3.5 py-2 rounded-lg border border-[#E2DDD2] bg-white text-xs font-semibold text-[#526273] hover:text-[#10212F] whitespace-nowrap"
          >
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirming(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold whitespace-nowrap"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="px-3 py-1.5 rounded-lg border border-[#E2DDD2] bg-white text-xs font-medium whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3.5 my-4 flex-1">
        {DISTRICTS.map((district) => {
          const p = progressMap[district.id];
          return (
            <div
              key={district.id}
              className="bg-white rounded-xl border border-[#E2DDD2] p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#0E293B] truncate">{district.stampTitle}</h3>
                <p className="text-xs text-[#526273] truncate">{district.title}</p>
                <p className="text-[11px] text-[#526273] mt-1.5 font-mono-tabular">
                  Best: {p?.bestScore ?? 0} pts · {p?.goldenFound ? 'Golden Stamp' : 'Standard'}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span
                  className={`text-xs font-semibold flex items-center gap-1 ${
                    p?.stampEarned ? 'text-[#0F766E]' : 'text-[#526273]'
                  }`}
                >
                  {p?.stampEarned && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {p?.stampEarned ? 'Stamped' : 'Pending'}
                </span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i <= (p?.stars ?? 0) ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
