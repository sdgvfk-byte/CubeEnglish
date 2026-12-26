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

type SentenceFilter = 'all' | 'statement' | 'question';

export const TenseMatrixModal: React.FC<TenseMatrixModalProps> = ({
  open,
  currentLevel,
  completedIds,
  onClose,
  onSelectLevelIndex,
}) => {
  const [selectedId, setSelectedId] = useState<TenseId>(currentLevel.tenseId);
  const [formFilter, setFormFilter] = useState<SentenceFilter>('all');

  useEffect(() => {
    if (open) {
      setSelectedId(currentLevel.tenseId);
      setFormFilter('all');
    }
  }, [open, currentLevel.tenseId]);

  if (!open) return null;

  const detail = TENSE_MATRIX[selectedId];
  const detailTheme = TENSE_THEMES[detail.tense];

  const allMatchingLevels = LEVELS.map((lv, idx) => ({ lv, idx })).filter(
    ({ lv }) => lv.tenseId === selectedId
  );

  const filteredLevels =
    formFilter === 'all'
      ? allMatchingLevels
      : allMatchingLevels.filter(({ lv }) => lv.sentenceType === formFilter);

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

            <div className="space-y-1.5">
              {TENSE_ROWS.map((row) => {
                const rowTheme = TENSE_THEMES[row.id];
                return (
                  <div
                    key={row.id}
                    className="grid grid-cols-[44px_repeat(4,minmax(0,1fr))] items-stretch gap-1"
                  >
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
                          onClick={() => {
                            setSelectedId(cellId);
                            setFormFilter('all');
                          }}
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
                            {allCellDone ? '✓ ' : ''}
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
            {/* Title + Active Badge */}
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
                  Текущее время
                </span>
              )}
            </div>

            {/* Essence */}
            <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-100">
              {detail.essence}
            </p>

            {/* STATEMENT vs QUESTION SIDE-BY-SIDE COMPARISON */}
            <div className="mt-3 rounded-xl border border-white/12 bg-black/35 p-3 space-y-2.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Повествовательное vs Вопросительное
              </div>

              {/* Statement Row */}
              <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/[0.06] px-2.5 py-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-emerald-300">
                  <span>. Повествовательное</span>
                  <span className="font-normal text-slate-400">{detail.formulas.positive}</span>
                </div>
                <div className="mt-1 font-display text-xs sm:text-sm font-bold text-white">
                  {detail.comparison.statementEn}
                </div>
                <div className="text-[11px] text-slate-400">
                  {detail.comparison.statementRu}
                </div>
              </div>

              {/* Question Row */}
              <div className="rounded-lg border border-sky-400/30 bg-sky-500/[0.07] px-2.5 py-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-sky-300">
                  <span>? Вопросительное</span>
                  <span className="font-normal text-slate-400">{detail.formulas.question}</span>
                </div>
                <div className="mt-1 font-display text-xs sm:text-sm font-bold text-white">
                  {detail.comparison.questionEn}
                </div>
                <div className="text-[11px] text-slate-400">
                  {detail.comparison.questionRu}
                </div>
              </div>

              {/* Compact Negative Row */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 rounded-lg border border-rose-400/20 bg-rose-500/[0.05] px-2.5 py-1.5 text-[11px]">
                <span className="font-bold text-rose-300">− Отрицание:</span>
                <span className="font-display font-semibold text-slate-100">
                  {detail.comparison.negativeEn}
                </span>
              </div>

              {/* Key Structural Difference Callout */}
              <div className="flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-400/[0.08] px-2.5 py-2 text-[11.5px] leading-snug text-amber-100">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                <div>
                  <span className="font-bold text-amber-200">Главное отличие: </span>
                  {detail.comparison.keyDifference}
                </div>
              </div>
            </div>

            {/* When Used + Markers */}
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

            <div className="mt-2.5 flex flex-wrap items-center gap-1">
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

            {/* Cube Tip */}
            <div className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2 text-[11px] text-slate-300">
              <Sparkles
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: detailTheme.colorHex }}
              />
              <span>{detail.cubeTip}</span>
            </div>

            {/* PRACTICE PHRASES WITH STATEMENT / QUESTION SWITCHER */}
            {allMatchingLevels.length > 0 && (
              <div className="mt-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Тренировать на кубиках
                  </div>

                  {/* Statement / Question Filter Switcher */}
                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/30 p-0.5 text-[10px] font-bold">
                    {(
                      [
                        { id: 'all', label: 'Все' },
                        { id: 'statement', label: '. Повеств.' },
                        { id: 'question', label: '? Вопрос' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFormFilter(opt.id)}
                        className={`rounded-md px-2 py-0.5 transition cursor-pointer ${
                          formFilter === opt.id
                            ? 'bg-white/18 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  {filteredLevels.map(({ lv, idx }) => {
                    const isHere = lv.id === currentLevel.id;
                    const isDone = completedIds.includes(lv.id);
                    const isQuestion = lv.sentenceType === 'question';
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
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded text-[10px] font-extrabold ${
                              isQuestion
                                ? 'bg-sky-500/25 text-sky-300'
                                : 'bg-emerald-500/25 text-emerald-300'
                            }`}
                          >
                            {isQuestion ? '?' : '.'}
                          </span>
                          {isDone && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          )}
                          <span className="truncate">«{lv.ruPhrase}»</span>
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
