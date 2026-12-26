import React from 'react';
import { ArrowLeftRight, CheckCircle2, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { TENSE_THEMES } from '../data/levels';
import { GrammarAnalysis, LevelDef } from '../types';

interface PhraseCardProps {
  level: LevelDef;
  analysis: GrammarAnalysis;
  hideHints: boolean;
  canToggleSentenceType: boolean;
  onToggleHideHints: () => void;
  onOpenTenseMatrix: () => void;
  onToggleSentenceType: () => void;
}

export const PhraseCard: React.FC<PhraseCardProps> = ({
  level,
  analysis,
  hideHints,
  canToggleSentenceType,
  onToggleHideHints,
  onOpenTenseMatrix,
  onToggleSentenceType,
}) => {
  const theme = TENSE_THEMES[level.targetTense];
  const isQuestion = level.sentenceType === 'question';

  return (
    <section
      className="relative shrink-0 overflow-hidden rounded-2xl border px-3.5 py-2.5 sm:px-5 sm:py-3.5 transition-all duration-500"
      style={{
        borderColor: analysis.isSolved ? theme.borderHex : `${theme.borderHex}70`,
        background: `radial-gradient(125% 145% at 50% 0%, ${theme.softBg} 0%, rgba(12, 16, 28, 0.94) 76%)`,
        boxShadow: analysis.isSolved
          ? `0 0 32px ${theme.glowRgba}, inset 0 0 20px ${theme.softBg}`
          : `0 0 22px ${theme.glowRgba.replace('0.58', '0.22').replace('0.56', '0.22')}, inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      {/* Top Luminous Energy Edge */}
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full animate-glow-breath"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.colorHex} 50%, transparent 100%)`,
          boxShadow: `0 0 16px ${theme.colorHex}`,
        }}
      />

      {/* Compact Single-Line Meta Strip */}
      <div className="mb-1.5 flex items-center justify-between gap-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          {/* Clickable Tense Selector Pill -> Opens 3x4 Interactive Tense Matrix */}
          <button
            type="button"
            onClick={onOpenTenseMatrix}
            title="Открыть таблицу времён и объяснения"
            className={`inline-flex min-w-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition hover:brightness-115 active:scale-95 cursor-pointer ${theme.badgeBgClass}`}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor: theme.colorHex,
                boxShadow: `0 0 8px ${theme.colorHex}`,
              }}
            />
            <span className="truncate">
              {hideHints ? theme.shortRu : level.tenseNameEn}
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-80" />
          </button>

          {/* 1-Tap Statement (.) <-> Question (?) Flipper inside the same tense! */}
          {canToggleSentenceType && (
            <button
              type="button"
              onClick={onToggleSentenceType}
              title={
                isQuestion
                  ? 'Переключить на повествовательное предложение (.)'
                  : 'Переключить на вопросительное предложение (?)'
              }
              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-bold transition active:scale-95 cursor-pointer ${
                isQuestion
                  ? 'border-sky-400/45 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                  : 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
              }`}
            >
              <span>{isQuestion ? '? Вопр.' : '. Повеств.'}</span>
              <ArrowLeftRight className="h-2.5 w-2.5 opacity-75" />
            </button>
          )}
        </div>

        {/* Right Controls: Match Badge + Eye Toggle + Counter */}
        <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold">
          {analysis.tenseMatched && !analysis.isSolved && (
            <span className="hidden xs:inline-flex sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 text-[10px] text-emerald-300 animate-snap-pop">
              <CheckCircle2 className="h-3 w-3" />
              Цвет
            </span>
          )}

          <button
            type="button"
            onClick={onToggleHideHints}
            aria-label={hideHints ? 'Показать переводы слов' : 'Скрыть переводы слов'}
            title={hideHints ? 'Показать переводы слов' : 'Скрыть переводы слов'}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-400 transition hover:bg-white/12 hover:text-white active:scale-90 cursor-pointer"
          >
            {hideHints ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
          </button>

          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-slate-400">
            {analysis.filledCount}/{analysis.totalSlots}
          </span>
        </div>
      </div>

      {/* Russian Phrase */}
      <h1
        className="font-display text-center text-[18px] sm:text-2xl font-bold tracking-tight text-white leading-snug"
        style={{
          textShadow: `0 0 22px ${theme.glowRgba}`,
        }}
      >
        «{level.ruPhrase}»
      </h1>
    </section>
  );
};
