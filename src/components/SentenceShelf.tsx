import React from 'react';
import { AlertTriangle, Check, Link2, RotateCw, Sparkles, X } from 'lucide-react';
import { POS_META, TENSE_THEMES } from '../data/levels';
import { CubeDef, GrammarAnalysis, LevelDef, PlacedCubeState } from '../types';
import { Cube3D } from './Cube3D';

interface SentenceShelfProps {
  level: LevelDef;
  placed: Record<string, PlacedCubeState>;
  analysis: GrammarAnalysis;
  activeCube: CubeDef | null;
  hoveredSlotId: string | null;
  rejectedSlotId: string | null;
  rejectReason: string | null;
  onSlotClick: (slotId: string) => void;
  onRemoveCube: (slotId: string) => void;
  onRotateSlot: (slotId: string, nextSteps: number) => void;
  compact: boolean;
}

export const SentenceShelf: React.FC<SentenceShelfProps> = ({
  level,
  placed,
  analysis,
  activeCube,
  hoveredSlotId,
  rejectedSlotId,
  rejectReason,
  onSlotClick,
  onRemoveCube,
  onRotateSlot,
  compact,
}) => {
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const theme = TENSE_THEMES[level.targetTense];
  const linkedPair = analysis.hint?.linkedSlots;

  return (
    <section className="relative flex flex-col gap-3">
      {/* The Physical Shelf Container */}
      <div
        className="relative rounded-2xl border bg-[#0E1320]/90 px-3 py-4 sm:px-5 sm:py-5 transition-all duration-500"
        style={{
          borderColor: analysis.isSolved
            ? `${theme.borderHex}AA`
            : 'rgba(148, 163, 184, 0.16)',
          boxShadow: analysis.isSolved
            ? `0 12px 40px -10px ${theme.glowRgba}, inset 0 1px 0 rgba(255,255,255,0.1)`
            : '0 14px 36px -12px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Shelf Header Bar */}
        <div className="mb-3 flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold uppercase tracking-wider text-slate-300">
              Полочка фразы
            </span>
            <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-slate-400">
              {analysis.filledCount} / {analysis.totalSlots}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-400/90">
            Свайп вверх / вниз по кубику — вращение граней
          </span>
          <span className="sm:hidden text-slate-400/90">⇅ Свайп по кубику</span>
        </div>

        {/* Slots Row — Wraps nicely on large phones/tablets or scrolls smoothly */}
        <div className="shelf-scroll flex flex-wrap items-end justify-center gap-x-2 gap-y-4 sm:gap-x-3 pb-1">
          {level.slots.map((slot, index) => {
            const p = placed[slot.id];
            const placedCube = p ? cubeMap.get(p.cubeId) : undefined;
            const posMeta = POS_META[slot.pos];
            const fb = analysis.slotFeedback[slot.id];

            const isCompatibleActive = Boolean(activeCube && activeCube.pos === slot.pos);
            const isHovered = hoveredSlotId === slot.id;
            const isHoveredCompatible = isHovered && isCompatibleActive;
            const isHoveredBlocked = isHovered && Boolean(activeCube) && !isCompatibleActive;
            const isRejected = rejectedSlotId === slot.id;
            const isLinked =
              linkedPair && (linkedPair[0] === slot.id || linkedPair[1] === slot.id);
            const isDoubleTense = fb?.status === 'double-tense';
            const isSpinNeeded = fb?.status === 'spin-needed';

            const slotWidth = compact ? 88 : 104;

            return (
              <div
                key={slot.id}
                data-slot-id={slot.id}
                onClick={() => onSlotClick(slot.id)}
                className={`relative flex flex-col items-center transition-transform duration-200 ${
                  isRejected ? 'animate-slot-shake' : ''
                } ${isHoveredCompatible ? 'scale-[1.06]' : ''}`}
                style={{ width: slotWidth }}
              >
                {/* Slot Body */}
                {placedCube && p ? (
                  <div className="relative animate-pop-in">
                    {/* Remove button */}
                    {!analysis.isSolved && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveCube(slot.id);
                        }}
                        aria-label={`Убрать кубик из слота ${slot.label}`}
                        className="absolute -right-2 top-3 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-slate-900/95 text-slate-400 shadow-md transition hover:border-rose-400/60 hover:bg-rose-500/20 hover:text-rose-200 active:scale-90 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}

                    {/* Highlight ring if linked or hover-swapping */}
                    <div
                      className={`rounded-2xl p-0.5 transition-all duration-300 ${
                        isHoveredCompatible
                          ? 'ring-2 ring-emerald-400/80 bg-emerald-500/10'
                          : isHoveredBlocked
                            ? 'ring-2 ring-rose-500/80 bg-rose-500/10'
                            : isDoubleTense
                              ? 'ring-2 ring-amber-400/85 bg-amber-400/10'
                              : isLinked
                                ? 'ring-1 ring-sky-400/55 bg-sky-500/5'
                                : ''
                      }`}
                    >
                      <Cube3D
                        cube={placedCube}
                        rotationSteps={p.rotationSteps}
                        onRotateSteps={(steps) => onRotateSlot(slot.id, steps)}
                        targetTense={level.targetTense}
                        size={compact ? 'sm' : 'md'}
                        interactive={!analysis.isSolved}
                        allowTapRotate={!activeCube}
                        celebrating={analysis.isSolved}
                        attentionPulse={isSpinNeeded || isDoubleTense}
                      />
                    </div>
                  </div>
                ) : (
                  /* Empty Recessed Socket */
                  <div className="flex flex-col items-center">
                    <div className="mb-1 h-5" />
                    <div
                      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all duration-200 ${
                        isHoveredCompatible
                          ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_rgba(52,211,153,0.35)]'
                          : isHoveredBlocked || isRejected
                            ? 'border-rose-500 bg-rose-500/15 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                            : isCompatibleActive
                              ? 'border-sky-400/85 bg-sky-500/10 shadow-[0_0_18px_rgba(56,189,248,0.25)] cursor-pointer'
                              : 'border-slate-700/80 bg-slate-900/65 hover:border-slate-600'
                      }`}
                      style={{
                        width: compact ? 80 : 96,
                        height: compact ? 62 : 74,
                      }}
                    >
                      {/* Slot Index Number */}
                      <span className="absolute left-2 top-1.5 text-[9px] font-bold text-slate-500">
                        {index + 1}
                      </span>

                      {/* Tense Carrier Spark Badge */}
                      {slot.tenseCarrier && (
                        <span
                          className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full animate-pulse"
                          style={{
                            backgroundColor: theme.colorHex,
                            boxShadow: `0 0 8px ${theme.colorHex}`,
                          }}
                          title="Этот слот держит цвет времени"
                        />
                      )}

                      <span
                        className="text-base font-bold leading-none opacity-80"
                        style={{ color: isHoveredBlocked ? '#FB7185' : posMeta.dotColor }}
                      >
                        {isHoveredBlocked ? '✕' : posMeta.symbol}
                      </span>
                      <span className="mt-1 px-1 text-center text-[10px] font-medium leading-tight text-slate-400">
                        {isHoveredCompatible
                          ? 'Отпусти!'
                          : isHoveredBlocked
                            ? 'Не сюда'
                            : slot.shortLabel}
                      </span>
                    </div>
                    <div className="mt-1 h-5" />
                  </div>
                )}

                {/* Physical Shelf Ledge Plate under each slot */}
                <div className="mt-0.5 flex w-full flex-col items-center">
                  <div
                    className="h-[3px] w-[88%] rounded-full transition-all duration-300"
                    style={{
                      backgroundColor:
                        fb?.status === 'correct'
                          ? analysis.isSolved
                            ? theme.colorHex
                            : 'rgba(52, 211, 153, 0.7)'
                          : isDoubleTense || isSpinNeeded
                            ? 'rgba(251, 191, 36, 0.85)'
                            : fb?.status === 'wrong-word'
                              ? 'rgba(251, 113, 133, 0.75)'
                              : 'rgba(148, 163, 184, 0.2)',
                      boxShadow:
                        analysis.isSolved
                          ? `0 0 12px ${theme.colorHex}`
                          : fb?.status === 'correct'
                            ? '0 0 8px rgba(52, 211, 153, 0.45)'
                            : 'none',
                    }}
                  />

                  {/* Slot Label + Micro Status */}
                  <div className="mt-1.5 flex items-center gap-1 max-w-full">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: posMeta.dotColor }}
                    />
                    <span className="truncate text-[10px] font-medium text-slate-400">
                      {slot.shortLabel}
                    </span>
                    {fb?.status === 'correct' && (
                      <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                    )}
                    {(isSpinNeeded || isDoubleTense) && (
                      <RotateCw className="h-2.5 w-2.5 shrink-0 text-amber-300 animate-spin" style={{ animationDuration: '3.2s' }} />
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Trailing Punctuation Mark on Shelf */}
          <div className="flex flex-col items-center pb-7 pl-0.5">
            <span
              className="font-display text-3xl font-bold transition-colors duration-300"
              style={{
                color: analysis.isSolved ? theme.colorHex : 'rgba(148, 163, 184, 0.35)',
                textShadow: analysis.isSolved ? `0 0 16px ${theme.glowRgba}` : 'none',
              }}
            >
              {level.punctuation}
            </span>
          </div>
        </div>
      </div>

      {/* Transient Reject Toast (Wrong Part of Speech) */}
      {rejectReason && (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/60 px-3.5 py-2.5 text-xs sm:text-sm text-rose-100 animate-pop-in">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{rejectReason}</span>
        </div>
      )}

      {/* Smart Pedagogical Grammar Hint Banner */}
      {!rejectReason && analysis.hint && (
        <div
          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-all duration-300 animate-pop-in ${
            analysis.hint.kind === 'solved'
              ? 'border-emerald-400/45 bg-emerald-950/45 text-emerald-100'
              : analysis.hint.kind === 'double-tense'
                ? 'border-amber-400/55 bg-amber-950/45 text-amber-100'
                : analysis.hint.kind === 'tense-locked'
                  ? 'border-sky-400/40 bg-sky-950/40 text-sky-100'
                  : analysis.hint.kind === 'wrong-word'
                    ? 'border-rose-400/40 bg-rose-950/35 text-rose-100'
                    : 'border-indigo-400/35 bg-indigo-950/35 text-indigo-100'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {analysis.hint.kind === 'solved' ? (
              <Sparkles className="h-4 w-4 text-emerald-300" />
            ) : analysis.hint.kind === 'double-tense' ? (
              <Link2 className="h-4 w-4 text-amber-300" />
            ) : analysis.hint.kind === 'tense-locked' ? (
              <Link2 className="h-4 w-4 text-sky-300" />
            ) : (
              <RotateCw className="h-4 w-4 text-indigo-300" />
            )}
          </div>
          <div className="leading-snug">
            <div className="font-semibold">{analysis.hint.title}</div>
            <div className="mt-0.5 text-xs opacity-85">{analysis.hint.message}</div>
          </div>
        </div>
      )}
    </section>
  );
};
