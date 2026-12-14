import React, { useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { DISTRICTS, DistrictProgress } from '../game/catalog';

interface PassportViewProps {
  progressMap: Record<string, DistrictProgress>;
  onResetProgress: () => void;
}

export const PassportView: React.FC<PassportViewProps> = ({ progressMap, onResetProgress }) => {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-[#E2DDD2] p-6">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#E2DDD2] pb-4 mb-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#10212F]">Traveler&apos;s Passport</h2>
          <p className="text-sm text-[#526273] mt-1">
            Earn stars in hidden-object districts and solve postcard puzzles to collect every stamp.
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#E2DDD2]">
        {DISTRICTS.map((district) => {
          const p = progressMap[district.id];
          return (
            <div key={district.id} className="py-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-[#10212F]">{district.stampTitle}</h3>
                <p className="text-sm text-[#526273]">{district.title}</p>
                <div className="flex items-center gap-2 text-xs text-[#526273] mt-1 font-mono-tabular">
                  <span>Best: {p?.bestScore ?? 0} pts</span>
                  <span aria-hidden="true">·</span>
                  <span>{p?.goldenFound ? 'Golden Stamp Found' : 'No Golden Stamp'}</span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span
                  className={`text-xs font-semibold flex items-center gap-1 ${
                    p?.stampEarned ? 'text-[#0F766E]' : 'text-[#526273]'
                  }`}
                >
                  {p?.stampEarned && <CheckCircle2 className="w-4 h-4" />}
                  {p?.stampEarned ? 'Stamped' : 'Pending'}
                </span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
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

      <div className="mt-6 pt-4 border-t border-[#E2DDD2] flex items-center justify-between gap-4">
        {!confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="px-4 py-2 rounded-lg border border-[#E2DDD2] text-xs font-semibold text-[#526273] hover:text-[#10212F] hover:bg-[#F6F4EE] transition-colors whitespace-nowrap"
          >
            Reset Passport Progress
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#526273]">Clear all local scores and stamps?</span>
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
              className="px-3 py-1.5 rounded-lg border border-[#E2DDD2] text-xs font-medium whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
