import React, { useState } from 'react';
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
  activeFilterPos: PartOfSpeech | 'all';
  draggingCubeId: string | null;
  hideHints: boolean;
  hasNextLevel: boolean;
  onChangeFilterPos: (pos: PartOfSpeech | 'all') => void;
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
  activeFilterPos,
  draggingCubeId,
  hideHints,
  hasNextLevel,
  onChangeFilterPos,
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

  const theme = TENSE_THEMES[level.targetTense];
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const focusedSlot = focusedSlotId
    ? level.slots.find((s) => s.id === focusedSlotId) ?? null
    : null;
  const focusedPlaced = focusedSlotId ? placed[focusedSlotId] ?? null : null;
  const focusedCube = focusedPlaced ? cubeMap.get(focusedPlaced.cubeId) ?? null : null;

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
  if (focusedSlot && focusedPlaced && focusedCube && isCubeRotatable(focusedCube)) {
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
        {/* Top Inspector Bar */}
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
                {hasVert
                  ? '↑↓ Время · ←→ Формы'
                  : '←→ Вращай влево-вправо'}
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

        {/* Center Arena: Bounded Vertical Time Rail + True Square 2-Axis 3D Cube */}
        <div className="flex flex-1 min-h-0 items-center justify-center gap-3 sm:gap-6">
          {/* Left Vertical Time Rail (Future ↑ / Present ● / Past ↓) */}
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

          {/* Square 2-Axis 3D Cube */}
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

          {/* Right Axis Legend Spacer (mirrors left rail visually & hints ← → when forms > 1) */}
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

        {/* Bottom Strip: Forms INSIDE the active Time Layer (swipe ← → or tap) */}
        <div className="flex items-center justify-center gap-1.5">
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
                className={`flex flex-1 max-w-[120px] items-center justify-center gap-1.5 rounded-xl border py-1.5 px-2 transition-all active:scale-95 cursor-pointer ${
                  isActive ? 'scale-[1.02]' : 'opacity-65 hover:opacity-100'
                }`}
                style={{
                  borderColor: isActive ? vis.border : 'rgba(148,163,184,0.18)',
                  backgroundColor: isActive ? vis.tagBg : 'rgba(15,23,42,0.55)',
                  boxShadow: isActive ? `0 0 12px ${vis.puddle}` : 'none',
                }}
              >
                <span
                  className="font-display text-xs sm:text-sm font-bold leading-none"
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
  // MODE 3: COMPACT CATEGORIZED CUBE BANK (Always Simple Present!)
  // =========================================================
  const placedCubeIds = new Set(Object.values(placed).map((p) => p.cubeId));

  const availableCategories = POS_ORDER.filter((pos) =>
    level.cubes.some((c) => c.pos === pos)
  );

  const highlightedPos: PartOfSpeech | null = focusedSlot ? focusedSlot.pos : null;
  const effectiveFilter: PartOfSpeech | 'all' =
    activeFilterPos !== 'all' ? activeFilterPos : 'all';

  const visibleCubes =
    effectiveFilter === 'all'
      ? level.cubes
      : level.cubes.filter((c) => c.pos === effectiveFilter);

  const orderedCubes = [...visibleCubes].sort(
    (a, b) => POS_ORDER.indexOf(a.pos) - POS_ORDER.indexOf(b.pos)
  );

  return (
    <section className="animate-dock-in flex flex-1 min-h-0 flex-col rounded-2xl border border-white/[0.08] bg-[#0B0F1A]/94 p-2.5 sm:p-3.5">
      {focusedSlot && focusedCube && !isCubeRotatable(focusedCube) ? (
        <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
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
      ) : (
        <div className="no-scrollbar mb-2 flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => onChangeFilterPos('all')}
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
              effectiveFilter === 'all'
                ? 'border-white/30 bg-white/14 text-white'
                : 'border-white/8 bg-white/[0.03] text-slate-400 hover:text-slate-200'
            }`}
          >
            Все
          </button>

          {availableCategories.map((pos) => {
            const meta = POS_META[pos];
            const isSelected = effectiveFilter === pos;
            const isPrompted = highlightedPos === pos && effectiveFilter === 'all';
            const remaining = level.cubes.filter(
              (c) => c.pos === pos && !placedCubeIds.has(c.id)
            ).length;

            return (
              <button
                key={pos}
                type="button"
                onClick={() => onChangeFilterPos(isSelected ? 'all' : pos)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'border-white/35 bg-white/15 text-white'
                    : isPrompted
                      ? 'border-sky-400/70 bg-sky-500/18 text-sky-200'
                      : 'border-white/8 bg-white/[0.03] text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: meta.dotColor }}
                />
                <span>{meta.shortRu}</span>
                {remaining === 0 && <Check className="h-2.5 w-2.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Dense Tactile 3D Cube Tiles — Every verb rests in simple Present form! */}
      <div className="no-scrollbar flex flex-1 min-h-0 flex-wrap content-start justify-center gap-1.5 sm:gap-2 overflow-y-auto pt-0.5 pb-1">
        {orderedCubes.map((cube) => {
          const isPlaced = placedCubeIds.has(cube.id);
          const isDragging = draggingCubeId === cube.id;
          const baseFace = getDefaultFace(cube);
          const vis = FACE_VISUALS[baseFace.tense];
          const posMeta = POS_META[cube.pos];
          const rotatable = isCubeRotatable(cube);
          const isHighlighted = highlightedPos !== null && highlightedPos === cube.pos;
          const isDimmedByFocus = highlightedPos !== null && highlightedPos !== cube.pos;

          if (isPlaced) {
            return (
              <button
                key={cube.id}
                type="button"
                onClick={() => onReturnPlacedCube(cube.id)}
                title="Нажми, чтобы вернуть кубик с полочки"
                className="flex h-[48px] sm:h-[54px] min-w-[74px] sm:min-w-[84px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-950/45 px-2 text-slate-600 transition hover:border-slate-600 hover:text-slate-300 cursor-pointer"
              >
                <span className="font-display text-xs font-semibold line-through">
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
              className={`relative flex h-[48px] sm:h-[56px] min-w-[74px] sm:min-w-[86px] flex-col items-center justify-center rounded-[12px] px-2.5 select-none touch-none transition-all duration-150 cursor-grab active:cursor-grabbing ${
                isDragging
                  ? 'opacity-25 scale-95'
                  : isHighlighted
                    ? 'scale-[1.04] ring-2 ring-sky-400/90'
                    : isDimmedByFocus
                      ? 'opacity-35'
                      : 'hover:-translate-y-0.5 active:scale-95'
              }`}
              style={{
                background: vis.surface,
                border: `1.5px solid ${vis.border}`,
                boxShadow: `0 4px 0 rgba(4, 7, 15, 0.92), 0 6px 14px rgba(0, 0, 0, 0.5), 0 0 12px ${vis.puddle}`,
              }}
            >
              <span
                className="pointer-events-none absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: posMeta.dotColor }}
              />

              {rotatable && (
                <ArrowUpDown
                  className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 opacity-80"
                  style={{ color: vis.tagText }}
                />
              )}

              <span
                className="font-display text-[15px] font-bold leading-none"
                style={{ color: vis.text }}
              >
                {baseFace.text}
              </span>

              {!hideHints ? (
                <span className="mt-1 max-w-[86px] truncate text-[9.5px] leading-none text-slate-400">
                  {cube.ruHint}
                </span>
              ) : (
                <span className="mt-1 text-[9px] leading-none text-slate-500">
                  {posMeta.shortRu}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
