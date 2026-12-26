import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  HelpCircle,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CubeBank } from './components/CubeBank';
import { GuideModal } from './components/GuideModal';
import { PhraseCard } from './components/PhraseCard';
import { SentenceShelf } from './components/SentenceShelf';
import { FACE_VISUALS, LEVELS, POS_META, TENSE_THEMES } from './data/levels';
import { analyzeShelf, getActiveFace } from './engine/grammarAnalyzer';
import { CubeDef, PlacedCubeState } from './types';
import {
  playCubeReject,
  playCubeSnap,
  playCubeTick,
  playLevelWin,
  setSoundEnabled,
  speakEnglish,
} from './utils/sound';
import { initTelegramMiniApp } from './utils/telegram';

interface DragSession {
  cube: CubeDef;
  startX: number;
  startY: number;
  x: number;
  y: number;
  isDragging: boolean;
}

const STORAGE_KEY = 'cube-english-completed-v1';

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>(loadCompleted);
  const [placed, setPlaced] = useState<Record<string, PlacedCubeState>>({});
  const [selectedCubeId, setSelectedCubeId] = useState<string | null>(null);
  const [drag, setDrag] = useState<DragSession | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [rejectedSlotId, setRejectedSlotId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [hideHints, setHideHints] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const rejectTimerRef = useRef<number | null>(null);
  const prevSolvedRef = useRef(false);

  const level = LEVELS[levelIdx];
  const theme = TENSE_THEMES[level.targetTense];
  const cubeMap = useMemo(
    () => new Map(level.cubes.map((c) => [c.id, c])),
    [level]
  );

  const analysis = useMemo(() => analyzeShelf(level, placed), [level, placed]);

  // Initialize Telegram Mini App SDK (fullscreen, disableVerticalSwipes, haptics, dark header)
  useEffect(() => {
    return initTelegramMiniApp();
  }, []);

  // Track responsive compact mode for cube sizing
  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync audio toggle
  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  // Persist completed levels
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [completedIds]);

  // Trigger win chime & voice pronunciation when solved
  useEffect(() => {
    if (analysis.isSolved && !prevSolvedRef.current) {
      playLevelWin();
      setCompletedIds((prev) =>
        prev.includes(level.id) ? prev : [...prev, level.id]
      );
      setSelectedCubeId(null);
      if (soundOn) {
        const timer = window.setTimeout(() => {
          speakEnglish(analysis.englishPreview);
        }, 420);
        prevSolvedRef.current = true;
        return () => window.clearTimeout(timer);
      }
    }
    prevSolvedRef.current = analysis.isSolved;
  }, [analysis.isSolved, analysis.englishPreview, level.id, soundOn]);

  const showReject = useCallback((slotId: string, reason: string) => {
    playCubeReject();
    setRejectedSlotId(slotId);
    setRejectReason(reason);
    if (rejectTimerRef.current) window.clearTimeout(rejectTimerRef.current);
    rejectTimerRef.current = window.setTimeout(() => {
      setRejectedSlotId(null);
      setRejectReason(null);
    }, 2600);
  }, []);

  const clearReject = useCallback(() => {
    setRejectedSlotId(null);
    setRejectReason(null);
  }, []);

  const placeCubeInSlot = useCallback(
    (cube: CubeDef, slotId: string) => {
      const slot = level.slots.find((s) => s.id === slotId);
      if (!slot) return;

      if (slot.pos !== cube.pos) {
        const cubePosLabel = POS_META[cube.pos].labelRu.toLowerCase();
        const slotPosLabel = POS_META[slot.pos].labelRu.toLowerCase();
        const initialText = cube.faces[cube.initialFaceIndex ?? 0].text;
        showReject(
          slotId,
          `Кубик «${initialText}» (${cubePosLabel}) не подходит сюда — эта полочка только для «${slotPosLabel}».`
        );
        return;
      }

      clearReject();
      const initialSteps = cube.initialFaceIndex ?? 0;
      const activeFace = getActiveFace(cube, initialSteps);
      playCubeSnap(activeFace.tense === level.targetTense);

      setPlaced((prev) => {
        const next: Record<string, PlacedCubeState> = {};
        // Remove cube if it was already placed in another slot
        for (const [k, v] of Object.entries(prev)) {
          if (v.cubeId !== cube.id) {
            next[k] = v;
          }
        }
        next[slotId] = {
          cubeId: cube.id,
          rotationSteps: initialSteps,
        };
        return next;
      });
      setSelectedCubeId(null);
    },
    [level, showReject, clearReject]
  );

  const handleQuickTapCube = useCallback(
    (cube: CubeDef) => {
      clearReject();
      const compatibleEmptySlots = level.slots.filter(
        (s) => s.pos === cube.pos && !placed[s.id]
      );
      if (compatibleEmptySlots.length === 1) {
        placeCubeInSlot(cube, compatibleEmptySlots[0].id);
        return;
      }

      // If no empty compatible slot, check if there is exactly 1 compatible slot (swap!)
      const compatibleAllSlots = level.slots.filter((s) => s.pos === cube.pos);
      if (compatibleAllSlots.length === 1) {
        placeCubeInSlot(cube, compatibleAllSlots[0].id);
        return;
      }

      // Multiple compatible slots -> highlight them for user to pick
      setSelectedCubeId((prev) => (prev === cube.id ? null : cube.id));
    },
    [level, placed, placeCubeInSlot, clearReject]
  );

  // Pointer drag-and-drop listeners for cubes in the bank
  useEffect(() => {
    if (!drag) return;

    const findSlotAtPoint = (x: number, y: number): string | null => {
      const els = document.elementsFromPoint(x, y);
      for (const el of els) {
        const slotEl = (el as HTMLElement).closest?.('[data-slot-id]') as HTMLElement | null;
        if (slotEl?.dataset.slotId) {
          return slotEl.dataset.slotId;
        }
      }
      return null;
    };

    const handleMove = (e: PointerEvent) => {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const movedEnough = drag.isDragging || Math.hypot(dx, dy) > 8;

      if (movedEnough) {
        const slotId = findSlotAtPoint(e.clientX, e.clientY);
        setHoveredSlotId(slotId);
      }

      setDrag((prev) =>
        prev
          ? {
              ...prev,
              x: e.clientX,
              y: e.clientY,
              isDragging: movedEnough,
            }
          : null
      );
    };

    const handleUp = (e: PointerEvent) => {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const wasDragging = drag.isDragging || Math.hypot(dx, dy) > 8;

      if (wasDragging) {
        const slotId = findSlotAtPoint(e.clientX, e.clientY);
        if (slotId) {
          placeCubeInSlot(drag.cube, slotId);
        }
      } else {
        handleQuickTapCube(drag.cube);
      }

      setDrag(null);
      setHoveredSlotId(null);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [drag, placeCubeInSlot, handleQuickTapCube]);

  const handleCubePointerDown = (e: React.PointerEvent, cube: CubeDef) => {
    if (analysis.isSolved) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    setDrag({
      cube,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      isDragging: false,
    });
  };

  const handleSlotClick = (slotId: string) => {
    if (!selectedCubeId || analysis.isSolved) return;
    const cube = cubeMap.get(selectedCubeId);
    if (!cube) return;
    placeCubeInSlot(cube, slotId);
  };

  const handleRemoveCube = (slotId: string) => {
    clearReject();
    playCubeTick(false);
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleReturnPlacedCube = (cubeId: string) => {
    if (analysis.isSolved) return;
    clearReject();
    playCubeTick(false);
    setPlaced((prev) => {
      const next: Record<string, PlacedCubeState> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (v.cubeId !== cubeId) next[k] = v;
      }
      return next;
    });
  };

  const handleRotateSlot = (slotId: string, nextSteps: number) => {
    clearReject();
    setPlaced((prev) => {
      const current = prev[slotId];
      if (!current) return prev;
      const cube = cubeMap.get(current.cubeId);
      if (cube) {
        const nextFace = getActiveFace(cube, nextSteps);
        playCubeTick(nextFace.tense === level.targetTense);
      }
      return {
        ...prev,
        [slotId]: {
          ...current,
          rotationSteps: nextSteps,
        },
      };
    });
  };

  const switchLevel = (nextIdx: number) => {
    prevSolvedRef.current = false;
    setLevelIdx(nextIdx);
    setPlaced({});
    setSelectedCubeId(null);
    setHoveredSlotId(null);
    clearReject();
  };

  const resetCurrentLevel = () => {
    prevSolvedRef.current = false;
    setPlaced({});
    setSelectedCubeId(null);
    clearReject();
    playCubeTick(false);
  };

  const activeCube = drag?.isDragging
    ? drag.cube
    : selectedCubeId
      ? cubeMap.get(selectedCubeId) ?? null
      : null;

  const ghostFace = drag?.isDragging
    ? drag.cube.faces[drag.cube.initialFaceIndex ?? 0]
    : null;
  const ghostVisual = ghostFace ? FACE_VISUALS[ghostFace.tense] : null;

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#090B12] text-slate-100">
      {/* Subtle Ambient Background Aura Reflecting Current Tense */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-35 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(60% 65% at 50% 0%, ${theme.glowRgba} 0%, transparent 100%)`,
        }}
      />

      {/* Main Responsive Shell */}
      <div
        className="relative mx-auto flex min-h-dvh max-w-4xl flex-col gap-3.5 px-3 py-3 sm:gap-4 sm:px-5 sm:py-5"
        style={{
          paddingTop: 'max(0.75rem, calc(var(--tg-safe-top, 0px) + 0.5rem))',
          paddingBottom: 'max(0.75rem, calc(var(--tg-safe-bottom, 0px) + 0.5rem))',
        }}
      >
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-2">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/90 shadow-lg">
              <img src="./cube-icon.svg" alt="CUBE" className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-base font-bold leading-none tracking-tight text-white">
                CUBE
              </div>
              <div className="mt-0.5 text-[10px] font-medium text-slate-400">
                Времена на кубиках
              </div>
            </div>
          </div>

          {/* Level Selector Pills */}
          <nav
            aria-label="Выбор фразы"
            className="order-3 flex w-full items-center justify-center gap-1.5 sm:order-2 sm:w-auto"
          >
            {LEVELS.map((lv, idx) => {
              const lvTheme = TENSE_THEMES[lv.targetTense];
              const isCurrent = idx === levelIdx;
              const isDone = completedIds.includes(lv.id);

              return (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => switchLevel(idx)}
                  title={`${lv.number}. ${lv.ruPhrase}`}
                  className={`relative flex h-8 min-w-[36px] items-center justify-center gap-1 rounded-xl border px-2 text-xs font-bold transition-all cursor-pointer ${
                    isCurrent
                      ? 'scale-105 text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-slate-200'
                  }`}
                  style={
                    isCurrent
                      ? {
                          borderColor: lvTheme.borderHex,
                          backgroundColor: lvTheme.softBg,
                          boxShadow: `0 0 14px ${lvTheme.glowRgba.replace('0.58', '0.35').replace('0.56', '0.35')}`,
                        }
                      : undefined
                  }
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: lvTheme.colorHex }}
                  />
                  <span>{lv.number}</span>
                  {isDone && (
                    <Check className="h-3 w-3 text-emerald-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="order-2 flex items-center gap-1.5 sm:order-3">
            <button
              type="button"
              onClick={resetCurrentLevel}
              title="Очистить полочку"
              aria-label="Очистить полочку"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              title={soundOn ? 'Выключить звук' : 'Включить звук'}
              aria-label={soundOn ? 'Выключить звук' : 'Включить звук'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer"
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-slate-500" />}
            </button>

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              title="Как работает метод"
              aria-label="Как работает метод"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* 1. TOP: Target Russian Phrase with Tense Glow */}
        <PhraseCard
          level={level}
          analysis={analysis}
          hideHints={hideHints}
          onToggleHideHints={() => setHideHints((h) => !h)}
          onSpeak={() => speakEnglish(analysis.englishPreview)}
          onNextLevel={() => {
            if (levelIdx + 1 < LEVELS.length) switchLevel(levelIdx + 1);
          }}
          hasNextLevel={levelIdx + 1 < LEVELS.length}
        />

        {/* 2. MIDDLE: Interactive 3D Sentence Shelf */}
        <SentenceShelf
          level={level}
          placed={placed}
          analysis={analysis}
          activeCube={activeCube}
          hoveredSlotId={hoveredSlotId}
          rejectedSlotId={rejectedSlotId}
          rejectReason={rejectReason}
          onSlotClick={handleSlotClick}
          onRemoveCube={handleRemoveCube}
          onRotateSlot={handleRotateSlot}
          compact={compact}
        />

        {/* 3. BOTTOM: Categorized Word Cubes Bank */}
        <CubeBank
          level={level}
          placed={placed}
          selectedCubeId={selectedCubeId}
          draggingCubeId={drag?.isDragging ? drag.cube.id : null}
          hideHints={hideHints}
          onCubePointerDown={handleCubePointerDown}
          onReturnPlacedCube={handleReturnPlacedCube}
        />

        {/* Compact Color Legend Footer */}
        <footer className="mt-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pb-2 pt-1 text-[11px] text-slate-400">
          {(['past', 'present', 'future'] as const).map((t) => {
            const th = TENSE_THEMES[t];
            return (
              <div key={t} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: th.colorHex,
                    boxShadow: `0 0 8px ${th.colorHex}`,
                  }}
                />
                <span>{th.labelRu}</span>
              </div>
            );
          })}
        </footer>
      </div>

      {/* Floating 3D Drag Ghost Overlay */}
      {drag?.isDragging && ghostFace && ghostVisual && (
        <div
          className="pointer-events-none fixed z-50 flex flex-col items-center justify-center rounded-2xl px-4 py-3 shadow-2xl"
          style={{
            left: drag.x,
            top: drag.y,
            transform: 'translate(-50%, -62%) scale(1.08)',
            minWidth: 92,
            minHeight: 66,
            background: ghostVisual.surface,
            border: `2px solid ${ghostVisual.border}`,
            boxShadow: `0 18px 36px rgba(0,0,0,0.6), ${ghostVisual.glow}`,
          }}
        >
          <span
            className="font-display text-lg font-bold leading-none"
            style={{ color: ghostVisual.text }}
          >
            {ghostFace.text}
          </span>
          <span className="mt-1 text-[10px] font-medium text-slate-300/85">
            {POS_META[drag.cube.pos].shortRu}
          </span>
        </div>
      )}

      {/* How-To / Legend Modal */}
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}

export default App;
