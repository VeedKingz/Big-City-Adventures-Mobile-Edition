import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { DistrictSpec } from '../game/catalog';
import { soundFx } from '../game/sound';

interface SlidingPuzzleProps {
  district: DistrictSpec;
  onBack: () => void;
  onStampEarned: () => void;
}

function createSolvableBoard(): number[] {
  const board = Array.from({ length: 16 }, (_, idx) => (idx === 15 ? 0 : idx + 1));
  let emptyIdx = 15;
  let prevIdx = -1;
  for (let step = 0; step < 80; step++) {
    const row = Math.floor(emptyIdx / 4);
    const col = emptyIdx % 4;
    const neighbors: number[] = [];
    if (row > 0) neighbors.push(emptyIdx - 4);
    if (row < 3) neighbors.push(emptyIdx + 4);
    if (col > 0) neighbors.push(emptyIdx - 1);
    if (col < 3) neighbors.push(emptyIdx + 1);
    const filtered = neighbors.filter((n) => n !== prevIdx);
    const next = filtered[Math.floor(Math.random() * filtered.length)];
    board[emptyIdx] = board[next];
    board[next] = 0;
    prevIdx = emptyIdx;
    emptyIdx = next;
  }
  return board;
}

function isBoardSolved(board: number[]): boolean {
  for (let i = 0; i < 15; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[15] === 0;
}

export const SlidingPuzzle: React.FC<SlidingPuzzleProps> = ({ district, onBack, onStampEarned }) => {
  const [board, setBoard] = useState<number[]>(() => createSolvableBoard());
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);

  const reshuffle = () => {
    setBoard(createSolvableBoard());
    setMoves(0);
    setSolved(false);
  };

  const handleTileTap = (idx: number) => {
    if (solved) return;
    const val = board[idx];
    if (val === 0) return;
    const emptyIdx = board.indexOf(0);
    const r1 = Math.floor(idx / 4);
    const c1 = idx % 4;
    const r2 = Math.floor(emptyIdx / 4);
    const c2 = emptyIdx % 4;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    const next = [...board];
    next[emptyIdx] = val;
    next[idx] = 0;
    setBoard(next);
    setMoves((m) => m + 1);
    soundFx.playFind();

    if (isBoardSolved(next)) {
      setSolved(true);
      soundFx.playWin();
      onStampEarned();
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E2DDD2] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#0E293B] text-white">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Back to itinerary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-sm font-semibold">{district.stampTitle} Stamp</h2>
            <p className="text-xs text-sky-200 font-mono-tabular">Moves: {moves}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={reshuffle}
          className="min-h-[40px] px-3 rounded-lg hover:bg-white/10 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" />
          Shuffle
        </button>
      </div>

      <div className="p-5 flex flex-col items-center">
        <p className="text-sm text-[#526273] text-center max-w-md mb-5">{district.puzzleHint}</p>

        <div className="w-full max-w-[340px] aspect-square bg-[#E7E2D6] p-2.5 rounded-2xl grid grid-cols-4 gap-2">
          {board.map((tile, idx) => {
            if (tile === 0) {
              return <div key={`empty-${idx}`} className="rounded-xl bg-[#D6CFC0]" />;
            }
            const correct = tile === idx + 1;
            return (
              <button
                key={tile}
                type="button"
                onClick={() => handleTileTap(idx)}
                className={`rounded-xl font-bold text-xl flex items-center justify-center transition-transform active:scale-95 min-h-[44px] border ${
                  correct
                    ? 'bg-[#0F766E] border-teal-300 text-white'
                    : 'bg-[#0E293B] border-slate-700 text-white hover:bg-[#163B54]'
                }`}
              >
                {tile}
              </button>
            );
          })}
        </div>

        {solved ? (
          <div className="w-full max-w-[340px] mt-5 p-4 rounded-xl bg-teal-50 border border-teal-200 text-center">
            <div className="flex items-center justify-center gap-2 text-[#0F766E] font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              Passport Stamp Unlocked
            </div>
            <p className="text-xs text-[#526273] mt-1">
              {district.stampTitle} solved in {moves} moves.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-3 w-full py-2.5 px-4 rounded-xl bg-[#0E293B] text-white text-sm font-semibold whitespace-nowrap"
            >
              Return to Itinerary
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="mt-5 text-sm font-medium text-[#526273] hover:text-[#10212F] underline-offset-4 hover:underline"
          >
            Back to City Itinerary
          </button>
        )}
      </div>
    </div>
  );
};
