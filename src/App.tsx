import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  HelpCircle,
  Link2,
  RotateCcw,
  RotateCw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BottomDock } from './components/BottomDock';
import { GuideModal } from './components/GuideModal';
import { PhraseCard } from './components/PhraseCard';
import { SentenceShelf } from './components/SentenceShelf';
import { FACE_VISUALS, LEVELS, POS_META, TENSE_THEMES } from './data/levels';
import { analyzeShelf, getActiveFace } from './engine/grammarAnalyzer';
import { CubeDef, PartOfSpeech, PlacedCubeState } from './types';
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
  const [focusedSlotId, setFocusedSlotId] = useState<string | null>(null);
  const [activeFilterPos, setActiveFilterPos] = useState<PartOfSpeech | 'all'>('all');
  const [drag, setDrag] = useState<DragSession | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [rejectedSlotId, setRejectedSlotId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [hideHints, setHideHints] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : true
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

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [completedIds]);

  // Trigger win chime, haptics & pronunciation on level completion
  useEffect(() => {
    if (analysis.isSolved && !prevSolvedRef.current) {
      playLevelWin();
      setCompletedIds((prev) =>
        prev.includes(level.id) ? prev : [...prev, level.id]
      );
      setFocusedSlotId(null);
      setActiveFilterPos('all');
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

  const clearReject = useCallback(() => {
    setRejectedSlotId(null);
    setRejectReason(null);
  }, []);

  const showReject = useCallback((slotId: string, reason: string) => {
    playCubeReject();
    setRejectedSlotId(slotId);
    setRejectReason(reason);
    if (rejectTimerRef.current) window.clearTimeout(rejectTimerRef.current);
    rejectTimerRef.current = window.setTimeout(() => {
      setRejectedSlotId(null);
      setRejectReason(null);
    }, 2400);
  }, []);

  const placeCubeInSlot = useCallback(
    (cube: CubeDef, slotId: string) => {
      const slot = level.slots.find((s) => s.id === slotId);
      if (!slot) return;

      if (slot.pos !== cube.pos) {
        const cubePosLabel = POS_META[cube.pos].shortRu.toLowerCase();
        const slotPosLabel = POS_META[slot.pos].shortRu.toLowerCase();
        const initialText = cube.faces[cube.initialFaceIndex ?? 0].text;
        showReject(
          slotId,
          `«${initialText}» (${cubePosLabel}) не встанет сюда — нужен «${slotPosLabel}»`
        );
        return;
      }

      clearReject();
      const initialSteps = cube.initialFaceIndex ?? 0;
      const activeFace = getActiveFace(cube, initialSteps);
      playCubeSnap(activeFace.tense === level.targetTense);

      setPlaced((prev) => {
        const next: Record<string, PlacedCubeState> = {};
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

      // Signature tactile UX: if a rotatable cube needs spinning (e.g., 'do' -> 'did'!),
      // smoothly open the big 3D Spin Stage right under the user's thumb!
      const needsSpin =
        cube.faces.length > 1 &&
        (slot.expectedCubeId === cube.id
          ? activeFace.text !== slot.expectedFaceText
          : Boolean(slot.tenseCarrier));

      if (needsSpin) {
        setFocusedSlotId(slotId);
        setActiveFilterPos('all');
      } else {
        setFocusedSlotId(null);
        setActiveFilterPos('all');
      }
    },
    [level, showReject, clearReject]
  );

  const handleQuickTapCube = useCallback(
    (cube: CubeDef) => {
      clearReject();

      // 1. If a compatible slot is currently focused, drop straight into it
      if (focusedSlotId) {
        const focusedSlot = level.slots.find((s) => s.id === focusedSlotId);
        if (focusedSlot && focusedSlot.pos === cube.pos) {
          placeCubeInSlot(cube, focusedSlot.id);
          return;
        }
      }

      // 2. Otherwise snap into first compatible empty slot
      const compatibleEmpty = level.slots.filter(
        (s) => s.pos === cube.pos && !placed[s.id]
      );
      if (compatibleEmpty.length > 0) {
        placeCubeInSlot(cube, compatibleEmpty[0].id);
        return;
      }

      // 3. Or swap into the compatible occupied slot
      const compatibleAny = level.slots.filter((s) => s.pos === cube.pos);
      if (compatibleAny.length > 0) {
        placeCubeInSlot(cube, compatibleAny[0].id);
      }
    },
    [level, placed, focusedSlotId, placeCubeInSlot, clearReject]
  );

  // Unified Pointer Drag-and-Drop from the Bottom Cube Bank onto the Shelf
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
        setHoveredSlotId(findSlotAtPoint(e.clientX, e.clientY));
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

  const handleTapEmptySlot = (slotId: string) => {
    if (analysis.isSolved) return;
    clearReject();
    const slot = level.slots.find((s) => s.id === slotId);
    if (!slot) return;

    if (focusedSlotId === slotId) {
      setFocusedSlotId(null);
      setActiveFilterPos('all');
    } else {
      playCubeTick(false);
      setFocusedSlotId(slotId);
      setActiveFilterPos(slot.pos);
    }
  };

  const handleTapPlacedSlot = (slotId: string) => {
    if (analysis.isSolved) return;
    clearReject();
    const p = placed[slotId];
    const slot = level.slots.find((s) => s.id === slotId);
    if (!p || !slot) return;
    const cube = cubeMap.get(p.cubeId);
    if (!cube) return;

    if (focusedSlotId === slotId) {
      setFocusedSlotId(null);
      setActiveFilterPos('all');
      return;
    }

    playCubeTick(false);
    setFocusedSlotId(slotId);
    if (cube.faces.length === 1) {
      // Single-face placed cube: filter tray to its POS for effortless 1-tap swap
      setActiveFilterPos(slot.pos);
    }
  };

  const handleRemoveSlot = (slotId: string) => {
    clearReject();
    playCubeTick(false);
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    setFocusedSlotId(null);
    setActiveFilterPos('all');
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
    setFocusedSlotId(null);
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
    setFocusedSlotId(null);
    setActiveFilterPos('all');
    setHoveredSlotId(null);
    clearReject();
  };

  const resetCurrentLevel = () => {
    prevSolvedRef.current = false;
    setPlaced({});
    setFocusedSlotId(null);
    setActiveFilterPos('all');
    clearReject();
    playCubeTick(false);
  };

  const ghostFace = drag?.isDragging
    ? drag.cube.faces[drag.cube.initialFaceIndex ?? 0]
    : null;
  const ghostVisual = ghostFace ? FACE_VISUALS[ghostFace.tense] : null;

  // Compute compact 1-line live status message (fixed slot height — never jumps layout!)
  const focusedEmptySlot =
    focusedSlotId && !placed[focusedSlotId]
      ? level.slots.find((s) => s.id === focusedSlotId) ?? null
      : null;

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#07090F] text-slate-100">
      {/* Ambient Background Aura Reflecting Current Tense */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[340px] opacity-35 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(65% 70% at 50% 0%, ${theme.glowRgba} 0%, transparent 100%)`,
        }}
      />

      {/* Single-Screen Zero-Scroll Studio Shell */}
      <div
        className="relative mx-auto flex h-full w-full max-w-3xl flex-col gap-2 px-2.5 sm:gap-3 sm:px-5"
        style={{
          paddingTop: 'max(0.5rem, calc(var(--tg-safe-top, 0px) + 0.35rem))',
          paddingBottom: 'max(0.5rem, calc(var(--tg-safe-bottom, 0px) + 0.35rem))',
        }}
      >
        {/* 1. COMPACT SINGLE-ROW TOP HEADER */}
        <header className="flex h-9 shrink-0 items-center justify-between gap-2">
          {/* Brand Logo */}
          <div className="flex items-center gap-1.5 shrink-0">
            <img src="./cube-icon.svg" alt="CUBE" className="h-6 w-6 rounded-md" />
            <span className="font-display text-sm font-bold tracking-tight text-white hidden xs:inline sm:inline">
              CUBE
            </span>
          </div>

          {/* Sleek Level Selector Dots/Numbers */}
          <nav
            aria-label="Выбор фразы"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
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
                  className={`flex h-7 min-w-[30px] items-center justify-center gap-0.5 rounded-lg border px-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                    isCurrent
                      ? 'text-white'
                      : 'border-white/8 bg-white/[0.03] text-slate-400 hover:bg-white/[0.08]'
                  }`}
                  style={
                    isCurrent
                      ? {
                          borderColor: lvTheme.borderHex,
                          backgroundColor: lvTheme.softBg,
                          boxShadow: `0 0 12px ${lvTheme.glowRgba.replace('0.58', '0.32').replace('0.56', '0.32')}`,
                        }
                      : undefined
                  }
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: lvTheme.colorHex }}
                  />
                  <span>{lv.number}</span>
                  {isDone && <Check className="h-2.5 w-2.5 text-emerald-400" />}
                </button>
              );
            })}
          </nav>

          {/* Compact Utility Icons */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={resetCurrentLevel}
              aria-label="Очистить полочку"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 active:scale-90 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              aria-label={soundOn ? 'Выключить звук' : 'Включить звук'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 active:scale-90 cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Как работает метод"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 active:scale-90 cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* 2. GLOWING RUSSIAN PHRASE CARD */}
        <PhraseCard
          level={level}
          analysis={analysis}
          hideHints={hideHints}
          onToggleHideHints={() => setHideHints((h) => !h)}
        />

        {/* 3. MAGNETIC 3D SENTENCE SHELF (ALL SLOTS ALWAYS IN VIEW) */}
        <SentenceShelf
          level={level}
          placed={placed}
          analysis={analysis}
          draggingCube={drag?.isDragging ? drag.cube : null}
          focusedSlotId={focusedSlotId}
          hoveredSlotId={hoveredSlotId}
          rejectedSlotId={rejectedSlotId}
          onTapEmptySlot={handleTapEmptySlot}
          onTapPlacedSlot={handleTapPlacedSlot}
          onRotateSlot={handleRotateSlot}
          compact={compact}
        />

        {/* 4. SLIM LIVE STATUS / GRAMMAR INSIGHT BAR (ZERO LAYOUT JUMP) */}
        <div className="shrink-0">
          {rejectReason ? (
            <div className="flex items-center gap-2 rounded-xl border border-rose-500/45 bg-rose-950/60 px-3 py-1.5 text-[11.5px] leading-snug text-rose-100 animate-snap-pop">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
              <span className="truncate">{rejectReason}</span>
            </div>
          ) : analysis.hint && analysis.hint.kind !== 'solved' ? (
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[11.5px] leading-snug transition-colors ${
                analysis.hint.kind === 'double-tense'
                  ? 'border-amber-400/55 bg-amber-950/50 text-amber-100'
                  : analysis.hint.kind === 'tense-locked'
                    ? 'border-sky-400/40 bg-sky-950/45 text-sky-100'
                    : analysis.hint.kind === 'wrong-word'
                      ? 'border-rose-400/40 bg-rose-950/40 text-rose-100'
                      : 'border-indigo-400/35 bg-indigo-950/40 text-indigo-100'
              }`}
            >
              {analysis.hint.kind === 'double-tense' ? (
                <Link2 className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              ) : analysis.hint.kind === 'tense-locked' ? (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              ) : (
                <RotateCw className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
              )}
              <span className="line-clamp-2">
                <strong className="font-semibold">{analysis.hint.title}:</strong>{' '}
                {analysis.hint.message}
              </span>
            </div>
          ) : !analysis.isSolved ? (
            <div className="flex items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-1.5 text-[11px] text-slate-400">
              {focusedEmptySlot ? (
                <span>
                  Выбери кубик <strong className="text-slate-200">«{focusedEmptySlot.label}»</strong> снизу
                </span>
              ) : analysis.filledCount === 0 ? (
                <span>Перетащи кубик на полочку или просто нажми на него</span>
              ) : (
                <span>Свайпай кубик вверх-вниз или нажми на него для 3D-вращения</span>
              )}
            </div>
          ) : null}
        </div>

        {/* 5. SMART THUMB-ZONE BOTTOM DOCK (Cube Bank / Hero 3D Spinner / Victory) */}
        <BottomDock
          level={level}
          placed={placed}
          analysis={analysis}
          focusedSlotId={focusedSlotId}
          activeFilterPos={activeFilterPos}
          draggingCubeId={drag?.isDragging ? drag.cube.id : null}
          hideHints={hideHints}
          hasNextLevel={levelIdx + 1 < LEVELS.length}
          onChangeFilterPos={(pos) => {
            setActiveFilterPos(pos);
            if (pos === 'all') setFocusedSlotId(null);
          }}
          onCubePointerDown={handleCubePointerDown}
          onRotateSlot={handleRotateSlot}
          onRemoveSlot={handleRemoveSlot}
          onReturnPlacedCube={handleReturnPlacedCube}
          onCloseFocus={() => {
            setFocusedSlotId(null);
            setActiveFilterPos('all');
          }}
          onSpeak={() => speakEnglish(analysis.englishPreview)}
          onNextLevel={() => {
            if (levelIdx + 1 < LEVELS.length) switchLevel(levelIdx + 1);
          }}
        />
      </div>

      {/* Floating 3D Physical Drag Ghost */}
      {drag?.isDragging && ghostFace && ghostVisual && (
        <div
          className="pointer-events-none fixed z-50 flex flex-col items-center justify-center rounded-2xl px-4 py-2.5"
          style={{
            left: drag.x,
            top: drag.y,
            transform: 'translate(-50%, -72%) scale(1.1) rotate(-2deg)',
            minWidth: 92,
            minHeight: 62,
            background: ghostVisual.surface,
            border: `2px solid ${ghostVisual.border}`,
            boxShadow: `0 18px 34px rgba(0,0,0,0.68), 0 4px 0 rgba(4,7,15,0.9), ${ghostVisual.glow}`,
          }}
        >
          <span
            className="font-display text-lg font-bold leading-none"
            style={{ color: ghostVisual.text }}
          >
            {ghostFace.text}
          </span>
          <span className="mt-1 text-[9.5px] font-semibold text-slate-300/85">
            {POS_META[drag.cube.pos].shortRu}
          </span>
        </div>
      )}

      {/* Compact How-To Modal */}
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}

export default App;
