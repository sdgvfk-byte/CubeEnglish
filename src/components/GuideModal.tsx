import React from 'react';
import { ArrowUpDown, Layers, Sparkles, X } from 'lucide-react';
import { TENSE_THEMES } from '../data/levels';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-pop-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#101524] p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть справку"
          className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-slate-400 transition hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-lg font-bold text-white">
          Как работает метод CUBE
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          В английском время и порядок слов работают как конструктор.
        </p>

        {/* Color Legend */}
        <div className="mt-4 space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Три цвета времени
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['past', 'present', 'future'] as const).map((tense) => {
              const theme = TENSE_THEMES[tense];
              return (
                <div
                  key={tense}
                  className="flex flex-col items-center rounded-xl border px-2 py-2.5 text-center"
                  style={{
                    borderColor: `${theme.borderHex}66`,
                    backgroundColor: theme.softBg,
                    boxShadow: `0 0 18px ${theme.glowRgba.replace('0.58', '0.18').replace('0.56', '0.18')}`,
                  }}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: theme.colorHex,
                      boxShadow: `0 0 10px ${theme.colorHex}`,
                    }}
                  />
                  <span className="mt-1.5 text-xs font-bold text-white">
                    {theme.shortRu}
                  </span>
                  <span className="text-[10px] text-slate-300/80">
                    {tense === 'past'
                      ? 'did / V2'
                      : tense === 'present'
                        ? 'do / does / +s'
                        : 'will'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mechanics */}
        <div className="mt-4 space-y-2.5 text-xs text-slate-300">
          <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-2.5">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <div>
              <span className="font-semibold text-white">Строгий порядок полочек:</span>{' '}
              каждый слот принимает только свою часть речи — глагол встанет только в слот
              глагола.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-2.5">
            <ArrowUpDown className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div>
              <span className="font-semibold text-white">Физика 3D-куба по двум осям:</span>{' '}
              сверху куба — <span className="text-rose-300">будущее 🔴</span> (тяни сверху
              вниз ↓), спереди — <span className="text-amber-300">настоящее 🟡</span>, снизу
              куба — <span className="text-sky-300">прошедшее 🔵</span> (тяни снизу вверх ↑).
              А <strong className="text-white">влево-вправо ← →</strong> — смена форм
              внутри выбранного времени (<code className="text-amber-200">do ↔ does</code>).
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <span className="font-semibold text-white">Правило одного времени:</span>{' '}
              если в вопросе уже стоит <code className="text-sky-300">did</code> или{' '}
              <code className="text-rose-300">will</code>, основной глагол остаётся в
              базовой форме (<code className="text-white">hear</code>, не{' '}
              <code className="text-slate-400">heard</code>).
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-white py-2.5 text-sm font-bold text-slate-950 transition hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
        >
          Понятно, к кубикам!
        </button>
      </div>
    </div>
  );
};
