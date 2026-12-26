import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Check,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { FACE_VISUALS, POS_META, POS_ORDER, TENSE_THEMES } from '../data/levels';
import {
  getActiveFace,
  getDefaultFace,
  getFormsAtLevel,
  hasVerticalAxis,
  isCubeRotatable,
} from '../engine/grammarAnalyzer';
import {
  CubeDef,
  GrammarAnalysis,
  LevelDef,
  PartOfSpeech,
  PlacedCubeState,
  TenseLevel,
} from '../types';
import { HeroCube3D } from './HeroCube3D';

interface BottomDockProps {
  level: LevelDef;
  placed: Record<string, PlacedCubeState>;
  analysis: GrammarAnalysis;
  focusedSlotId: string | null;
  draggingCubeId: string | null;
  hideHints: boolean;
  hasNextLevel: boolean;
  onCubePointerDown: (e: React.PointerEvent, cube: CubeDef) => void;
  onChangeSlotCubeState: (
    slotId: string,
    nextLevel: TenseLevel,
    nextFormIndex: number
  ) => void;
  onRemoveSlot: (slotId: string) => void;
  onReturnPlacedCube: (cubeId: string) => void;
  onCloseFocus: () => void;
  onSpeak: () => void;
  onNextLevel: () => void;
}

const TIME_STEPS: { level: TenseLevel; label: string; color: string; short: string }[] = [
  { level: 1, label: 'Будущее', short: 'Буд.', color: '#FB7185' },
  { level: 0, label: 'Настоящее', short: 'Наст.', color: '#FACC15' },
  { level: -1, label: 'Прошедшее', short: 'Прош.', color: '#38BDF8' },
];

export const BottomDock: React.FC<BottomDockProps> = ({
  level,
  placed,
  analysis,
  focusedSlotId,
  draggingCubeId,
  hideHints,
  hasNextLevel,
  onCubePointerDown,
  onChangeSlotCubeState,
  onRemoveSlot,
  onReturnPlacedCube,
  onCloseFocus,
  onSpeak,
  onNextLevel,
}) => {
  const [extAnim, setExtAnim] = useState<{
    id: number;
    axis: 'x' | 'y';
    dir: -1 | 1;
    nextLevel: TenseLevel;
    nextFormIndex: number;
  } | null>(null);

  const columnRefs = useRef<Partial<Record<PartOfSpeech, HTMLDivElement | null>>>({});

  const theme = TENSE_THEMES[level.targetTense];
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const focusedSlot = focusedSlotId
    ? level.slots.find((s) => s.id === focusedSlotId) ?? null
    : null;
  const focusedPlaced = focusedSlotId ? placed[focusedSlotId] ?? null : null;
  const focusedCube = focusedPlaced ? cubeMap.get(focusedPlaced.cubeId) ?? null : null;

  const isHeroSpinMode = Boolean(
    !analysis.isSolved &&
      focusedSlot &&
      focusedPlaced &&
      focusedCube &&
      isCubeRotatable(focusedCube)
  );

  // When user taps any slot on the shelf, smoothly scroll its POS column into center view!
  useEffect(() => {
    if (!focusedSlot || isHeroSpinMode || analysis.isSolved) return;
    const colEl = columnRefs.current[focusedSlot.pos];
    if (colEl) {
      colEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [focusedSlot, isHeroSpinMode, analysis.isSolved]);

  // =========================================================
  // MODE 1: VICTORY CARD
  // =========================================================
  if (analysis.isSolved) {
    return (
      <section
        className="animate-dock-in relative flex flex-1 min-h-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5"
        style={{
          borderColor: `${theme.borderHex}95`,
          background: `radial-gradient(120% 100% at 50% 0%, ${theme.softBg} 0%, rgba(12, 16, 28, 0.96) 75%)`,
          boxShadow: `0 0 36px ${theme.glowRgba.replace('0.58', '0.26').replace('0.56', '0.26')}`,
        }}
      >
        <div className="flex flex-col items-center text-center my-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            Фраза собрана идеально!
          </div>

          <div
            className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
            style={{ textShadow: `0 0 18px ${theme.glowRgba}` }}
          >
            {analysis.englishPreview}
          </div>

          <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300/90">
            {level.explanation}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onSpeak}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 py-3 text-sm font-semibold text-white transition hover:bg-white/18 active:scale-[0.98] cursor-pointer"
          >
            <Volume2 className="h-4 w-4" />
            Прослушать
          </button>

          {hasNextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex flex-[1.3] items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-slate-950 transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
              style={{
                backgroundColor: theme.colorHex,
                boxShadow: `0 0 22px ${theme.glowRgba}`,
              }}
            >
              Следующая фраза
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>
    );
  }

  // =========================================================
  // MODE 2: HERO 2-AXIS 3D SPIN STAGE (↑↓ Time · ←→ Forms!)
  // =========================================================
  if (isHeroSpinMode && focusedSlot && focusedPlaced && focusedCube) {
    const activeFace = getActiveFace(focusedCube, focusedPlaced);
    const hasVert = hasVerticalAxis(focusedCube);
    const currentForms = getFormsAtLevel(focusedCube, focusedPlaced.tenseLevel);
    const hasHoriz = currentForms.length > 1;
    const isSlotCorrect = analysis.slotFeedback[focusedSlot.id]?.status === 'correct';
    const posMeta = POS_META[focusedSlot.pos];

    const triggerVertical = (targetLvl: TenseLevel) => {
      if (targetLvl === focusedPlaced.tenseLevel) return;
      if (getFormsAtLevel(focusedCube, targetLvl).length === 0) return;
      setExtAnim({
        id: Date.now() + Math.random(),
        axis: 'x',
        dir: targetLvl > focusedPlaced.tenseLevel ? 1 : -1,
        nextLevel: targetLvl,
        nextFormIndex: 0,
      });
    };

    const triggerHorizontal = (targetFormIdx: number) => {
      if (targetFormIdx === focusedPlaced.formIndex) return;
      setExtAnim({
        id: Date.now() + Math.random(),
        axis: 'y',
        dir: targetFormIdx > focusedPlaced.formIndex ? 1 : -1,
        nextLevel: focusedPlaced.tenseLevel,
        nextFormIndex: targetFormIdx,
      });
    };

    return (
      <section className="animate-dock-in relative flex flex-1 min-h-0 flex-col justify-between rounded-2xl border border-white/12 bg-[#0B101D]/95 p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
              style={{
                backgroundColor: `${posMeta.dotColor}24`,
                color: posMeta.dotColor,
              }}
            >
              {posMeta.symbol}
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white leading-tight">
                {hasVert ? '↑↓ Время · ←→ Формы' : '←→ Вращай влево-вправо'}
              </div>
              <div className="truncate text-[10px] text-slate-400">
                {activeFace.hint ?? focusedCube.ruHint}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onRemoveSlot(focusedSlot.id)}
              title="Убрать с полочки"
              className="flex h-8 items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-[11px] font-medium text-slate-300 transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200 active:scale-95 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Убрать</span>
            </button>

            <button
              type="button"
              onClick={onCloseFocus}
              className="flex h-8 items-center gap-1 rounded-xl px-3 text-xs font-bold transition active:scale-95 cursor-pointer"
              style={
                isSlotCorrect
                  ? {
                      backgroundColor: theme.colorHex,
                      color: '#07090F',
                      boxShadow: `0 0 16px ${theme.glowRgba}`,
                    }
                  : {
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      color: '#FFFFFF',
                    }
              }
            >
              {isSlotCorrect && <Check className="h-3.5 w-3.5" />}
              <span>Готово</span>
            </button>
          </div>
        </div>

        <div className="flex flex-1 min-h-0 items-center justify-center gap-3 sm:gap-6">
          {hasVert && (
            <div className="flex flex-col items-stretch gap-1.5">
              {TIME_STEPS.map((step) => {
                const exists = getFormsAtLevel(focusedCube, step.level).length > 0;
                const isActive = focusedPlaced.tenseLevel === step.level;
                if (!exists) return null;

                return (
                  <button
                    key={step.level}
                    type="button"
                    onClick={() => triggerVertical(step.level)}
                    className={`flex items-center gap-1.5 rounded-xl border px-2 py-1 text-[10.5px] font-bold transition-all active:scale-95 cursor-pointer ${
                      isActive
                        ? 'text-white scale-[1.04]'
                        : 'border-white/8 bg-white/[0.03] text-slate-500 hover:text-slate-300'
                    }`}
                    style={
                      isActive
                        ? {
                            borderColor: step.color,
                            backgroundColor: `${step.color}24`,
                            boxShadow: `0 0 12px ${step.color}44`,
                          }
                        : undefined
                    }
                  >
                    {step.level === 1 ? (
                      <ArrowUp className="h-3 w-3" style={{ color: step.color }} />
                    ) : step.level === -1 ? (
                      <ArrowDown className="h-3 w-3" style={{ color: step.color }} />
                    ) : (
                      <span
                        className="h-2 w-2 rounded-full mx-0.5"
                        style={{ backgroundColor: step.color }}
                      />
                    )}
                    <span>{step.short}</span>
                  </button>
                );
              })}
            </div>
          )}

          <HeroCube3D
            key={focusedSlot.id}
            cube={focusedCube}
            tenseLevel={focusedPlaced.tenseLevel}
            formIndex={focusedPlaced.formIndex}
            targetTense={level.targetTense}
            onChangeCubeState={(nextLvl, nextForm) =>
              onChangeSlotCubeState(focusedSlot.id, nextLvl, nextForm)
            }
            externalAnim={extAnim}
          />

          {hasVert && (
            <div className="hidden xs:flex sm:flex w-[68px] flex-col items-center justify-center text-center">
              {hasHoriz ? (
                <div className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2 text-[10px] text-slate-300">
                  <ArrowLeftRight className="h-3.5 w-3.5 text-amber-300" />
                  <span className="leading-tight font-medium">
                    {currentForms.length} формы
                  </span>
                </div>
              ) : (
                <div className="text-[10px] text-slate-500 leading-tight px-1">
                  1 форма
                </div>
              )}
            </div>
          )}
        </div>

        <div className="no-scrollbar flex items-center justify-center gap-1.5 overflow-x-auto py-0.5">
          {hasHoriz && (
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-slate-500 mr-0.5" />
          )}
          {currentForms.map((face, idx) => {
            const vis = FACE_VISUALS[face.tense];
            const isActive = idx === focusedPlaced.formIndex;
            return (
              <button
                key={`${face.text}-${idx}`}
                type="button"
                onClick={() => triggerHorizontal(idx)}
                className={`flex shrink-0 min-w-[56px] items-center justify-center gap-1 rounded-xl border py-1.5 px-2.5 transition-all active:scale-95 cursor-pointer ${
                  isActive ? 'scale-[1.03]' : 'opacity-65 hover:opacity-100'
                }`}
                style={{
                  borderColor: isActive ? vis.border : 'rgba(148,163,184,0.18)',
                  backgroundColor: isActive ? vis.tagBg : 'rgba(15,23,42,0.55)',
                  boxShadow: isActive ? `0 0 12px ${vis.puddle}` : 'none',
                }}
              >
                <span
                  className="font-display text-[11.5px] sm:text-xs font-bold leading-none whitespace-nowrap"
                  style={{ color: isActive ? vis.text : '#CBD5E1' }}
                >
                  {face.text}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // =========================================================
  // MODE 3: VERTICAL COLUMNS BY PART OF SPEECH (Aux ALWAYS First!)
  // =========================================================
  const placedCubeIds = new Set(Object.values(placed).map((p) => p.cubeId));
  const neededPosSet = new Set(level.slots.map((s) => s.pos));
  const unfilledPosSet = new Set(
    level.slots.filter((s) => !placed[s.id]).map((s) => s.pos)
  );
  const highlightedPos: PartOfSpeech | null = focusedSlot ? focusedSlot.pos : null;

  return (
    <section className="animate-dock-in flex flex-1 min-h-0 flex-col rounded-2xl border border-white/[0.08] bg-[#0B0F1A]/94 p-2 sm:p-3">
      {/* If user tapped a fixed placed cube on the shelf, show crisp remove bar */}
      {focusedSlot && focusedCube && !isCubeRotatable(focusedCube) && (
        <div className="mb-2 flex shrink-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
          <div className="min-w-0 text-xs text-slate-300 truncate">
            <span className="font-semibold text-white">
              «{getDefaultFace(focusedCube).text}»
            </span>{' '}
            в слоте «{focusedSlot.shortLabel}» — выбери замену или убери
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onRemoveSlot(focusedSlot.id)}
              className="flex items-center gap-1 rounded-lg bg-rose-500/20 border border-rose-400/40 px-2 py-1 text-[11px] font-semibold text-rose-200 active:scale-95 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              Убрать
            </button>
            <button
              type="button"
              onClick={onCloseFocus}
              className="rounded-lg bg-white/10 px-2 py-1 text-[11px] font-semibold text-white active:scale-95 cursor-pointer"
            >
              Ок
            </button>
          </div>
        </div>
      )}

      {/* Horizontal Strip of Vertical Part-of-Speech Columns (AUX ALWAYS #1!) */}
      <div className="no-scrollbar flex flex-1 min-h-0 gap-2 overflow-x-auto">
        {POS_ORDER.map((pos) => {
          const meta = POS_META[pos];
          const colCubes = level.cubes.filter((c) => c.pos === pos);
          if (colCubes.length === 0) return null;

          const isNeeded = neededPosSet.has(pos);
          const hasUnfilledSlot = unfilledPosSet.has(pos);
          const isAllFilledForPos = isNeeded && !hasUnfilledSlot;
          const isFocusedCol = highlightedPos === pos;

          return (
            <div
              key={pos}
              ref={(el) => {
                columnRefs.current[pos] = el;
              }}
              className={`flex h-full w-[102px] sm:w-[114px] shrink-0 flex-col rounded-xl border transition-all duration-200 ${
                isFocusedCol
                  ? 'border-sky-400/80 bg-sky-950/25 shadow-[0_0_18px_rgba(56,189,248,0.2)]'
                  : isNeeded
                    ? 'border-white/[0.09] bg-slate-900/55'
                    : 'border-white/[0.04] bg-slate-950/45 opacity-60'
              }`}
            >
              {/* Sticky Column Header */}
              <div className="flex shrink-0 items-center justify-between gap-1 border-b border-white/[0.07] px-2 py-1.5">
                <div className="flex items-center gap-1 min-w-0">
                  <span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded text-[9.5px] font-bold"
                    style={{
                      backgroundColor: `${meta.dotColor}24`,
                      color: meta.dotColor,
                    }}
                  >
                    {meta.symbol}
                  </span>
                  <span className="truncate text-[10.5px] font-bold text-slate-200">
                    {meta.shortRu}
                  </span>
                </div>

                {isAllFilledForPos ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : (
                  <span className="text-[9.5px] font-semibold text-slate-500">
                    {colCubes.length}
                  </span>
                )}
              </div>

              {/* Vertical Scrollable Stack of Word Cubes in this Column */}
              <div className="no-scrollbar flex flex-1 min-h-0 flex-col gap-1.5 overflow-y-auto p-1.5">
                {colCubes.map((cube) => {
                  const isPlaced = placedCubeIds.has(cube.id);
                  const isDragging = draggingCubeId === cube.id;
                  const baseFace = getDefaultFace(cube);
                  const vis = FACE_VISUALS[baseFace.tense];
                  const rotatable = isCubeRotatable(cube);

                  if (isPlaced) {
                    return (
                      <button
                        key={cube.id}
                        type="button"
                        onClick={() => onReturnPlacedCube(cube.id)}
                        title="Нажми, чтобы вернуть кубик с полочки"
                        className="flex w-full shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-950/55 py-2 px-1.5 text-slate-600 transition hover:border-slate-600 hover:text-slate-300 cursor-pointer"
                      >
                        <span className="font-display text-xs font-semibold line-through leading-none">
                          {baseFace.text}
                        </span>
                        <span className="mt-0.5 text-[8.5px]">на полочке</span>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={cube.id}
                      role="button"
                      tabIndex={0}
                      onPointerDown={(e) => onCubePointerDown(e, cube)}
                      className={`relative flex w-full shrink-0 flex-col items-center justify-center rounded-[10px] py-2 px-1.5 select-none transition-all duration-150 cursor-grab active:cursor-grabbing ${
                        isDragging
                          ? 'opacity-25 scale-95'
                          : 'hover:brightness-110 active:scale-95'
                      }`}
                      style={{
                        background: vis.surface,
                        border: `1.5px solid ${vis.border}`,
                        boxShadow: `0 3px 0 rgba(4, 7, 15, 0.9), 0 0 10px ${vis.puddle}`,
                      }}
                    >
                      {rotatable && (
                        <ArrowUpDown
                          className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 opacity-75"
                          style={{ color: vis.tagText }}
                        />
                      )}

                      <span
                        className="font-display text-[14px] font-bold leading-none"
                        style={{ color: vis.text }}
                      >
                        {baseFace.text}
                      </span>

                      {!hideHints && (
                        <span className="mt-1 max-w-full truncate text-[9.5px] leading-none text-slate-400">
                          {cube.ruHint}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
