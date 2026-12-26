import React from 'react';
import { Check, RotateCw } from 'lucide-react';
import { POS_META, TENSE_THEMES } from '../data/levels';
import { CubeDef, GrammarAnalysis, LevelDef, PlacedCubeState } from '../types';
import { ShelfCube3D } from './ShelfCube3D';

interface SentenceShelfProps {
  level: LevelDef;
  placed: Record<string, PlacedCubeState>;
  analysis: GrammarAnalysis;
  draggingCube: CubeDef | null;
  focusedSlotId: string | null;
  hoveredSlotId: string | null;
  rejectedSlotId: string | null;
  onTapEmptySlot: (slotId: string) => void;
  onTapPlacedSlot: (slotId: string) => void;
  onRotateSlot: (slotId: string, nextSteps: number) => void;
  compact: boolean;
}

export const SentenceShelf: React.FC<SentenceShelfProps> = ({
  level,
  placed,
  analysis,
  draggingCube,
  focusedSlotId,
  hoveredSlotId,
  rejectedSlotId,
  onTapEmptySlot,
  onTapPlacedSlot,
  onRotateSlot,
  compact,
}) => {
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const theme = TENSE_THEMES[level.targetTense];
  const linkedPair = analysis.hint?.linkedSlots;

  return (
    <section
      className="relative shrink-0 rounded-2xl border bg-[#0C101C]/92 px-2 py-2.5 sm:px-4 sm:py-3.5 transition-all duration-500"
      style={{
        borderColor: analysis.isSolved
          ? `${theme.borderHex}B0`
          : 'rgba(148, 163, 184, 0.14)',
        boxShadow: analysis.isSolved
          ? `0 10px 34px -10px ${theme.glowRgba}, inset 0 1px 0 rgba(255,255,255,0.1)`
          : '0 10px 28px -12px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      {/* Centered Magnetic Slots Grid (4+3 cleanly on mobile, single row on desktop) */}
      <div className="flex flex-wrap items-end justify-center gap-x-1.5 gap-y-2.5 sm:gap-x-2.5 sm:gap-y-3">
        {level.slots.map((slot, index) => {
          const p = placed[slot.id];
          const placedCube = p ? cubeMap.get(p.cubeId) : undefined;
          const posMeta = POS_META[slot.pos];
          const fb = analysis.slotFeedback[slot.id];

          const isCompatibleDrag = Boolean(draggingCube && draggingCube.pos === slot.pos);
          const isIncompatibleDrag = Boolean(draggingCube && draggingCube.pos !== slot.pos);
          const isHovered = hoveredSlotId === slot.id;
          const isHoveredCompatible = isHovered && isCompatibleDrag;
          const isHoveredBlocked = isHovered && isIncompatibleDrag;
          const isRejected = rejectedSlotId === slot.id;
          const isFocused = focusedSlotId === slot.id;
          const isLinked =
            linkedPair && (linkedPair[0] === slot.id || linkedPair[1] === slot.id);

          const isDoubleTense = fb?.status === 'double-tense';
          const isSpinNeeded = fb?.status === 'spin-needed';

          const slotW = compact ? 76 : 98;
          const emptyW = compact ? 72 : 94;
          const emptyH = compact ? 50 : 64;

          return (
            <div
              key={slot.id}
              data-slot-id={slot.id}
              className={`relative flex flex-col items-center transition-transform duration-150 ${
                isRejected ? 'animate-slot-shake' : ''
              } ${isHoveredCompatible ? 'scale-[1.07]' : ''}`}
              style={{ width: slotW }}
            >
              {placedCube && p ? (
                <div
                  className={`relative animate-snap-pop rounded-2xl p-[2px] transition-all duration-200 ${
                    isHoveredCompatible
                      ? 'ring-2 ring-emerald-400 bg-emerald-500/10'
                      : isHoveredBlocked
                        ? 'ring-2 ring-rose-500 bg-rose-500/10'
                        : isDoubleTense
                          ? 'ring-2 ring-amber-400/90 bg-amber-400/10'
                          : isFocused
                            ? 'ring-2 ring-white/80 bg-white/[0.06]'
                            : isLinked
                              ? 'ring-1 ring-sky-400/55 bg-sky-500/5'
                              : ''
                  }`}
                >
                  <ShelfCube3D
                    cube={placedCube}
                    rotationSteps={p.rotationSteps}
                    onRotateSteps={(steps) => onRotateSlot(slot.id, steps)}
                    onTapCube={() => onTapPlacedSlot(slot.id)}
                    targetTense={level.targetTense}
                    isFocused={isFocused}
                    isSolved={analysis.isSolved}
                    needsAttention={isSpinNeeded || isDoubleTense}
                    compact={compact}
                  />
                </div>
              ) : (
                /* Empty Magnetic Socket */
                <button
                  type="button"
                  onClick={() => onTapEmptySlot(slot.id)}
                  className={`relative flex flex-col items-center justify-center rounded-[13px] border-[1.5px] border-dashed transition-all duration-150 cursor-pointer ${
                    isHoveredCompatible
                      ? 'border-emerald-400 bg-emerald-500/18 shadow-[0_0_22px_rgba(52,211,153,0.4)]'
                      : isHoveredBlocked || isRejected
                        ? 'border-rose-500 bg-rose-500/18 shadow-[0_0_18px_rgba(244,63,94,0.35)]'
                        : isCompatibleDrag
                          ? 'border-sky-400/90 bg-sky-500/12 shadow-[0_0_16px_rgba(56,189,248,0.28)]'
                          : isFocused
                            ? 'border-white/75 bg-white/[0.08] shadow-[0_0_16px_rgba(255,255,255,0.16)]'
                            : isIncompatibleDrag
                              ? 'border-slate-800/70 bg-slate-950/40 opacity-45'
                              : 'border-slate-700/75 bg-slate-900/55 hover:border-slate-500'
                  }`}
                  style={{ width: emptyW, height: emptyH }}
                >
                  <span className="absolute left-1.5 top-1 text-[9px] font-bold text-slate-500">
                    {index + 1}
                  </span>

                  {/* Glowing beacon dot on the slot that carries the sentence's tense color */}
                  {slot.tenseCarrier && (
                    <span
                      className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full animate-pulse"
                      style={{
                        backgroundColor: theme.colorHex,
                        boxShadow: `0 0 8px ${theme.colorHex}`,
                      }}
                    />
                  )}

                  <span
                    className="text-sm font-bold leading-none"
                    style={{
                      color: isHoveredBlocked ? '#FB7185' : posMeta.dotColor,
                    }}
                  >
                    {isHoveredBlocked ? '✕' : posMeta.symbol}
                  </span>
                  <span className="mt-1 px-1 text-center text-[9.5px] font-medium leading-none text-slate-400">
                    {isHoveredCompatible
                      ? 'Сюда!'
                      : isHoveredBlocked
                        ? 'Нет'
                        : slot.shortLabel}
                  </span>
                </button>
              )}

              {/* Recessed Shelf LED Bar + Micro Label */}
              <div className="mt-1 flex w-full flex-col items-center">
                <div
                  className="h-[2.5px] w-[84%] rounded-full transition-all duration-300"
                  style={{
                    backgroundColor:
                      fb?.status === 'correct'
                        ? analysis.isSolved
                          ? theme.colorHex
                          : 'rgba(52, 211, 153, 0.8)'
                        : isDoubleTense || isSpinNeeded
                          ? 'rgba(251, 191, 36, 0.92)'
                          : fb?.status === 'wrong-word'
                            ? 'rgba(251, 113, 133, 0.85)'
                            : isFocused
                              ? 'rgba(255, 255, 255, 0.75)'
                              : 'rgba(148, 163, 184, 0.18)',
                    boxShadow: analysis.isSolved
                      ? `0 0 10px ${theme.colorHex}`
                      : fb?.status === 'correct'
                        ? '0 0 6px rgba(52, 211, 153, 0.45)'
                        : 'none',
                  }}
                />
                <div className="mt-0.5 flex items-center gap-0.5 max-w-full">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: posMeta.dotColor }}
                  />
                  <span className="truncate text-[9.5px] font-medium text-slate-400">
                    {slot.shortLabel}
                  </span>
                  {fb?.status === 'correct' && (
                    <Check className="h-2.5 w-2.5 shrink-0 text-emerald-400" />
                  )}
                  {(isSpinNeeded || isDoubleTense) && (
                    <RotateCw
                      className="h-2.5 w-2.5 shrink-0 text-amber-300 animate-spin"
                      style={{ animationDuration: '3s' }}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Trailing Punctuation */}
        <div className="flex flex-col items-center pb-5 pl-0.5">
          <span
            className="font-display text-2xl font-bold transition-colors duration-300"
            style={{
              color: analysis.isSolved ? theme.colorHex : 'rgba(148, 163, 184, 0.3)',
              textShadow: analysis.isSolved ? `0 0 14px ${theme.glowRgba}` : 'none',
            }}
          >
            {level.punctuation}
          </span>
        </div>
      </div>
    </section>
  );
};
