import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { LEVELS, TENSE_THEMES } from '../data/levels';
import {
  ASPECT_COLUMNS,
  TENSE_MATRIX,
  TENSE_ROWS,
  TenseId,
} from '../data/tenseMatrix';
import { LevelDef } from '../types';

interface TenseMatrixModalProps {
  open: boolean;
  currentLevel: LevelDef;
  completedIds: string[];
  onClose: () => void;
  onSelectLevelIndex: (levelIndex: number) => void;
}

export const TenseMatrixModal: React.FC<TenseMatrixModalProps> = ({
  open,
  currentLevel,
  completedIds,
  onClose,
  onSelectLevelIndex,
}) => {
  const [selectedId, setSelectedId] = useState<TenseId>(currentLevel.tenseId);

  useEffect(() => {
    if (open) {
      setSelectedId(currentLevel.tenseId);
    }
  }, [open, currentLevel.tenseId]);

  if (!open) return null;

  const detail = TENSE_MATRIX[selectedId];
  const detailTheme = TENSE_THEMES[detail.tense];

  // Find all playable practice levels matching this tense cell
  const matchingLevels = LEVELS.map((lv, idx) => ({ lv, idx })).filter(
    ({ lv }) => lv.tenseId === selectedId
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/78 p-0 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-dock-in relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#0C111E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <h2 className="font-display text-base font-bold text-white leading-tight">
              Карта времён английского
            </h2>
            <p className="text-[11px] text-slate-400">
              ↑ Будущее · ● Настоящее · ↓ Прошедшее · ←→ Формы
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть таблицу времён"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-slate-400 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-3.5 py-3 space-y-3">
          {/* 3x4 INTERACTIVE TENSE MATRIX TABLE */}
          <div className="rounded-2xl border border-white/10 bg-[#080B14] p-2.5">
            {/* Aspect Column Headers */}
            <div className="mb-1.5 grid grid-cols-[44px_repeat(4,minmax(0,1fr))] gap-1 text-center">
              <div />
              {ASPECT_COLUMNS.map((col) => (
                <div key={col.id} className="leading-tight">
                  <div className="text-[10px] font-bold text-slate-200 truncate">
                    {col.label}
                  </div>
                  <div className="text-[8.5px] text-slate-500 truncate">
                    {col.shortRu}
                  </div>
                </div>
              ))}
            </div>

            {/* 3 Vertical Time Rows: TOP = Future (Red), MIDDLE = Present (Yellow), BOTTOM = Past (Blue) */}
            <div className="space-y-1.5">
              {TENSE_ROWS.map((row) => {
                const rowTheme = TENSE_THEMES[row.id];
                return (
                  <div
                    key={row.id}
                    className="grid grid-cols-[44px_repeat(4,minmax(0,1fr))] items-stretch gap-1"
                  >
                    {/* Row Time Axis Label */}
                    <div className="flex flex-col items-center justify-center rounded-xl bg-white/[0.03] px-1 py-1 text-center">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: rowTheme.colorHex,
                          boxShadow: `0 0 8px ${rowTheme.colorHex}`,
                        }}
                      />
                      <span className="mt-1 text-[9.5px] font-bold text-slate-300 leading-none">
                        {row.shortRu}
                      </span>
                    </div>

                    {/* 4 Horizontal Aspect Cells */}
                    {ASPECT_COLUMNS.map((col) => {
                      const cellId: TenseId = `${row.id}_${col.id}`;
                      const isSelected = selectedId === cellId;
                      const isCurrentLevelTense = currentLevel.tenseId === cellId;
                      const cellLevels = LEVELS.filter((lv) => lv.tenseId === cellId);
                      const cellDoneCount = cellLevels.filter((lv) =>
                        completedIds.includes(lv.id)
                      ).length;
                      const allCellDone =
                        cellLevels.length > 0 && cellDoneCount === cellLevels.length;

                      return (
                        <button
                          key={cellId}
                          type="button"
                          onClick={() => setSelectedId(cellId)}
                          className={`relative flex flex-col items-center justify-center rounded-xl border px-1 py-2 text-center transition-all active:scale-95 cursor-pointer ${
                            isSelected ? 'scale-[1.03]' : 'hover:brightness-125'
                          }`}
                          style={{
                            borderColor: isSelected
                              ? rowTheme.borderHex
                              : isCurrentLevelTense
                                ? `${rowTheme.borderHex}75`
                                : 'rgba(148, 163, 184, 0.14)',
                            backgroundColor: isSelected
                              ? rowTheme.softBg
                              : 'rgba(15, 23, 42, 0.65)',
                            boxShadow: isSelected
                              ? `0 0 14px ${rowTheme.glowRgba.replace('0.58', '0.35').replace('0.56', '0.35')}`
                              : 'none',
                          }}
                        >
                          <span
                            className="text-[10px] font-bold leading-tight"
                            style={{
                              color: isSelected ? '#FFFFFF' : '#CBD5E1',
                            }}
                          >
                            {TENSE_MATRIX[cellId].shortEn}
                          </span>

                          <span
                            className="mt-0.5 text-[8.5px] font-semibold leading-none"
                            style={{
                              color: allCellDone
                                ? '#34D399'
                                : isCurrentLevelTense
                                  ? rowTheme.colorHex
                                  : '#64748B',
                            }}
                          >
                            {allCellDone
                              ? '✓ '
                              : ''}
                            {cellDoneCount}/{cellLevels.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* DETAILED EXPLANATION CARD FOR SELECTED TENSE */}
          <div
            className="rounded-2xl border p-3.5 transition-all duration-300"
            style={{
              borderColor: `${detailTheme.borderHex}66`,
              background: `radial-gradient(120% 100% at 50% 0%, ${detailTheme.softBg} 0%, rgba(15, 21, 36, 0.96) 75%)`,
            }}
          >
            {/* Title + Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: detailTheme.colorHex,
                      boxShadow: `0 0 10px ${detailTheme.colorHex}`,
                    }}
                  />
                  <h3 className="font-display text-base font-bold text-white">
                    {detail.nameEn}
                  </h3>
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-300">
                  {detail.nameRu}
                </div>
              </div>

              {currentLevel.tenseId === selectedId && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Текущая фраза
                </span>
              )}
            </div>

            {/* Essence */}
            <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-100">
              {detail.essence}
            </p>

            {/* When Used */}
            <div className="mt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Когда используется
              </div>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                {detail.whenUsed.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5 leading-snug">
                    <span style={{ color: detailTheme.colorHex }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Markers */}
            <div className="mt-3 flex flex-wrap items-center gap-1">
              <span className="mr-1 text-[10px] font-semibold text-slate-400">
                Маркеры:
              </span>
              {detail.markers.map((m) => (
                <span
                  key={m}
                  className="rounded-md border border-white/10 bg-black/30 px-1.5 py-0.5 text-[10px] font-medium text-slate-200"
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Word Order Formulas */}
            <div className="mt-3 rounded-xl border border-white/10 bg-black/30 p-2.5 space-y-1 text-[11px]">
              <div className="flex gap-2">
                <span className="w-3 font-bold text-emerald-400">+</span>
                <span className="text-slate-200">{detail.formulas.positive}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-3 font-bold text-sky-400">?</span>
                <span className="text-slate-200">{detail.formulas.question}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-3 font-bold text-rose-400">−</span>
                <span className="text-slate-200">{detail.formulas.negative}</span>
              </div>
            </div>

            {/* Live Example + Cube Tip */}
            <div className="mt-3 rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
              <div className="font-display text-xs sm:text-sm font-bold text-white">
                {detail.exampleEn}
              </div>
              <div className="text-[11px] text-slate-400">{detail.exampleRu}</div>
              <div className="mt-1.5 flex items-start gap-1.5 border-t border-white/8 pt-1.5 text-[11px] text-slate-300">
                <Sparkles
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: detailTheme.colorHex }}
                />
                <span>{detail.cubeTip}</span>
              </div>
            </div>

            {/* Jump directly to any of the 3 practice phrases for this tense! */}
            {matchingLevels.length > 0 && (
              <div className="mt-3 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Примеры для тренировки ({matchingLevels.length})
                </div>
                <div className="flex flex-col gap-1.5">
                  {matchingLevels.map(({ lv, idx }, localNum) => {
                    const isHere = lv.id === currentLevel.id;
                    const isDone = completedIds.includes(lv.id);
                    return (
                      <button
                        key={lv.id}
                        type="button"
                        onClick={() => {
                          onSelectLevelIndex(idx);
                          onClose();
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition active:scale-[0.98] cursor-pointer"
                        style={
                          isHere
                            ? {
                                borderColor: detailTheme.borderHex,
                                backgroundColor: `${detailTheme.colorHex}26`,
                                color: '#FFFFFF',
                              }
                            : {
                                borderColor: `${detailTheme.borderHex}55`,
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                color: '#F8FAFC',
                              }
                        }
                      >
                        <span className="flex items-center gap-1.5 min-w-0 truncate">
                          {isDone && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          )}
                          <span className="truncate">
                            {localNum + 1}. «{lv.ruPhrase}»
                          </span>
                        </span>
                        <span
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold text-slate-950"
                          style={{ backgroundColor: detailTheme.colorHex }}
                        >
                          {isHere ? 'Открыто' : 'Выбрать'}
                          {!isHere && <ArrowRight className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
