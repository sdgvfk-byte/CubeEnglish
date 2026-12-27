import React, { useState } from 'react';
import { ArrowUpDown, BookOpen, Layers, Sparkles, X } from 'lucide-react';
import { POS_META, TENSE_THEMES } from '../data/levels';
import { TENSE_MATRIX } from '../data/tenseMatrix';
import { LevelDef } from '../types';

interface WordOrderModalProps {
  open: boolean;
  level: LevelDef;
  onClose: () => void;
  onOpenTenseMatrix: () => void;
}

export const WordOrderModal: React.FC<WordOrderModalProps> = ({
  open,
  level,
  onClose,
  onOpenTenseMatrix,
}) => {
  const [tab, setTab] = useState<'logic' | 'controls'>('logic');

  if (!open) return null;

  const theme = TENSE_THEMES[level.targetTense];
  const tenseInfo = TENSE_MATRIX[level.tenseId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/78 p-0 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-dock-in relative flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#0C111E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" style={{ color: theme.colorHex }} />
            <h2 className="font-display text-base font-bold text-white">
              Почему такой порядок слов?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть объяснение"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-slate-400 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex shrink-0 gap-1.5 px-4 pt-3">
          <button
            type="button"
            onClick={() => setTab('logic')}
            className={`flex-1 rounded-xl border py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === 'logic'
                ? 'border-white/25 bg-white/12 text-white'
                : 'border-white/8 bg-white/[0.03] text-slate-400 hover:text-slate-200'
            }`}
          >
            Логика этой фразы
          </button>
          <button
            type="button"
            onClick={() => setTab('controls')}
            className={`flex-1 rounded-xl border py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === 'controls'
                ? 'border-white/25 bg-white/12 text-white'
                : 'border-white/8 bg-white/[0.03] text-slate-400 hover:text-slate-200'
            }`}
          >
            Как работают кубики
          </button>
        </div>

        {/* Body */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-3">
          {tab === 'logic' ? (
            <div className="space-y-3">
              {/* Current Phrase + Formula Summary */}
              <div
                className="rounded-2xl border p-3"
                style={{
                  borderColor: `${theme.borderHex}66`,
                  background: `radial-gradient(120% 100% at 50% 0%, ${theme.softBg} 0%, rgba(12, 16, 28, 0.95) 80%)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold ${theme.badgeBgClass}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: theme.colorHex }}
                    />
                    {tenseInfo.nameEn} ·{' '}
                    {level.sentenceType === 'question' ? 'Вопрос' : 'Утверждение'}
                  </span>
                </div>

                <div className="mt-2 font-display text-sm font-bold text-white">
                  «{level.ruPhrase}»
                </div>

                {/* Visual Slot Chain */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1">
                  {level.slots.map((slot, i) => {
                    const posMeta = POS_META[slot.pos];
                    return (
                      <React.Fragment key={slot.id}>
                        <span
                          className="inline-flex items-center gap-1 rounded-lg border px-1.5 py-0.5 text-[10px] font-semibold text-slate-200"
                          style={{
                            borderColor: slot.tenseCarrier
                              ? theme.borderHex
                              : 'rgba(148, 163, 184, 0.22)',
                            backgroundColor: slot.tenseCarrier
                              ? `${theme.colorHex}20`
                              : 'rgba(15, 23, 42, 0.7)',
                          }}
                        >
                          <span style={{ color: posMeta.dotColor }}>{i + 1}.</span>
                          <span>{slot.shortLabel}</span>
                        </span>
                        {i < level.slots.length - 1 && (
                          <span className="text-[10px] text-slate-500">→</span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* Step-by-Step English Grammar Reasoning */}
              <div className="space-y-2">
                {level.wordOrderLogic.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
                  >
                    <div className="text-xs font-bold text-white leading-snug">
                      {item.step}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.rule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Link to Full 3x4 Tense Matrix */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTenseMatrix();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: theme.colorHex }} />
                Открыть полную таблицу всех 12 времён
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Three Time Colors */}
              <div className="grid grid-cols-3 gap-2">
                {(['future', 'present', 'past'] as const).map((tense) => {
                  const tTheme = TENSE_THEMES[tense];
                  return (
                    <div
                      key={tense}
                      className="flex flex-col items-center rounded-xl border px-2 py-2.5 text-center"
                      style={{
                        borderColor: `${tTheme.borderHex}66`,
                        backgroundColor: tTheme.softBg,
                      }}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: tTheme.colorHex,
                          boxShadow: `0 0 10px ${tTheme.colorHex}`,
                        }}
                      />
                      <span className="mt-1.5 text-xs font-bold text-white">
                        {tTheme.shortRu}
                      </span>
                      <span className="text-[10px] text-slate-300/80">
                        {tense === 'future'
                          ? 'верх ↓'
                          : tense === 'present'
                            ? 'центр ●'
                            : 'низ ↑'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <span className="font-semibold text-white">Члены предложения и части речи:</span>{' '}
                    на полочке сверху подписаны <strong>члены предложения</strong> (строгий порядок
                    ролей: <em>Подлежащее → Сказуемое → Дополнение → Место → Время</em>), а в
                    столбиках снизу — <strong>части речи</strong> (цветная точка показывает,
                    какая часть речи подходит для роли). Тап ставит слово, удержание — перетаскивает.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-2.5">
                  <ArrowUpDown className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div>
                    <span className="font-semibold text-white">Физика 3D-куба:</span>{' '}
                    сверху — <span className="text-rose-300">будущее 🔴</span> (тяни сверху вниз ↓),
                    спереди — <span className="text-amber-300">настоящее 🟡</span>,
                    снизу — <span className="text-sky-300">прошедшее 🔵</span> (тяни снизу вверх ↑).
                    Влево-вправо ← → — формы внутри времени.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="shrink-0 border-t border-white/10 p-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-white py-2.5 text-sm font-bold text-slate-950 transition hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
          >
            Понятно, вернуться к фразе
          </button>
        </div>
      </div>
    </div>
  );
};
