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
    <div className="w-full h-full bg-[#0E293B] p-5 flex items-center justify-center gap-6">
      {/* Left: Square 4x4 Tile Grid */}
      <div className="h-full max-h-[420px] aspect-square bg-[#E7E2D6] p-3 rounded-2xl grid grid-cols-4 gap-2 border-2 border-[#D97706]">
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
              className={`rounded-xl font-bold text-xl flex items-center justify-center transition-transform active:scale-95 border ${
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

      {/* Right: Stamp Goal & Controls Plaque */}
      <div className="flex-1 max-w-sm h-full max-h-[420px] bg-[#FAF5E8] rounded-2xl border-2 border-[#D97706] p-5 flex flex-col justify-between text-[#10212F]">
        <div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-lg hover:bg-amber-900/10 flex items-center justify-center"
              aria-label="Back to main menu"
            >
              <ArrowLeft className="w-4 h-4 text-[#0E293B]" />
            </button>
            <h2 className="font-display text-lg font-bold text-[#0E293B]">
              {district.stampTitle} Stamp
            </h2>
          </div>
          <p className="text-sm text-[#526273] mt-3 leading-relaxed">{district.puzzleHint}</p>
          <p className="text-base font-bold text-[#0E293B] mt-4 font-mono-tabular">
            Moves: {moves}
          </p>
        </div>

        {solved ? (
          <div className="p-4 rounded-xl bg-teal-50 border border-teal-300 text-center">
            <div className="flex items-center justify-center gap-2 text-[#0F766E] font-bold">
              <CheckCircle2 className="w-5 h-5" />
              Passport Stamp Unlocked
            </div>
            <p className="text-xs text-[#526273] mt-1">
              Solved in {moves} moves.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-3 w-full py-2.5 px-4 rounded-xl bg-[#0E293B] text-white text-sm font-semibold whitespace-nowrap"
            >
              Main Menu
            </button>
          </div>
        ) : (
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={reshuffle}
              className="flex-1 py-2.5 px-3 rounded-xl border border-[#D97706]/50 bg-white hover:bg-amber-50 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Shuffle
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-2.5 px-3 rounded-xl bg-[#0E293B] text-white text-xs font-semibold whitespace-nowrap"
            >
              Main Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
