import React from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Sparkles, Volume2 } from 'lucide-react';
import { TENSE_THEMES } from '../data/levels';
import { GrammarAnalysis, LevelDef } from '../types';

interface PhraseCardProps {
  level: LevelDef;
  analysis: GrammarAnalysis;
  hideHints: boolean;
  onToggleHideHints: () => void;
  onSpeak: () => void;
  onNextLevel: () => void;
  hasNextLevel: boolean;
}

export const PhraseCard: React.FC<PhraseCardProps> = ({
  level,
  analysis,
  hideHints,
  onToggleHideHints,
  onSpeak,
  onNextLevel,
  hasNextLevel,
}) => {
  const theme = TENSE_THEMES[level.targetTense];

  return (
    <section
      className="relative overflow-hidden rounded-2xl border px-4 py-4 sm:px-6 sm:py-5 transition-all duration-500"
      style={{
        borderColor: analysis.isSolved ? theme.borderHex : `${theme.borderHex}88`,
        background: `radial-gradient(120% 130% at 50% 0%, ${theme.softBg} 0%, rgba(15, 20, 34, 0.92) 72%)`,
        boxShadow: analysis.isSolved
          ? `0 0 38px ${theme.glowRgba}, inset 0 0 24px ${theme.softBg}`
          : `0 0 24px ${theme.glowRgba.replace('0.58', '0.28').replace('0.56', '0.28')}, inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      {/* Top Aura Glow Line */}
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full animate-pulse-aura"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.colorHex} 50%, transparent 100%)`,
          boxShadow: `0 0 18px ${theme.colorHex}`,
        }}
      />

      {/* Meta Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${theme.badgeBgClass}`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: theme.colorHex,
                boxShadow: `0 0 8px ${theme.colorHex}`,
              }}
            />
            {hideHints ? theme.shortRu : `${level.tenseNameRu} · ${level.tenseNameEn}`}
          </span>

          {analysis.tenseMatched && !analysis.isSolved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 text-[11px] font-medium text-emerald-300 animate-pop-in">
              <CheckCircle2 className="h-3 w-3" />
              Цвет времени совпал
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleHideHints}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
          title="Скрыть или показать название времени и русские подсказки на кубиках"
        >
          {hideHints ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{hideHints ? 'Показать подсказки' : 'Без подсказок'}</span>
        </button>
      </div>

      {/* Main Russian Phrase */}
      <div className="text-center">
        <h1
          className="font-display text-xl sm:text-2xl md:text-[28px] font-bold tracking-tight text-white leading-snug"
          style={{
            textShadow: `0 0 22px ${theme.glowRgba}`,
          }}
        >
          «{level.ruPhrase}»
        </h1>

        {/* Solved celebration banner */}
        {analysis.isSolved ? (
          <div className="mt-3.5 flex flex-col items-center gap-3 animate-pop-in">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/30 px-4 py-2">
              <Sparkles className="h-4 w-4 shrink-0" style={{ color: theme.colorHex }} />
              <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white">
                {analysis.englishPreview}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={onSpeak}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-white/20 active:scale-95 cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                Прослушать
              </button>

              {hasNextLevel && (
                <button
                  type="button"
                  onClick={onNextLevel}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 transition hover:brightness-110 active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: theme.colorHex,
                    boxShadow: `0 0 20px ${theme.glowRgba}`,
                  }}
                >
                  Следующая фраза
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300/80">
            Собери перевод на полочке ниже и прокрути кубик времени до{' '}
            <span className={`font-semibold ${theme.textClass}`}>
              {level.targetTense === 'past'
                ? 'синего'
                : level.targetTense === 'present'
                  ? 'жёлтого'
                  : 'красного'}
            </span>{' '}
            свечения
          </p>
        )}
      </div>
    </section>
  );
};
