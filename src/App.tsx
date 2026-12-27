import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Link2,
  RotateCcw,
  RotateCw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BottomDock } from './components/BottomDock';
import { PhraseCard } from './components/PhraseCard';
import { SentenceShelf } from './components/SentenceShelf';
import { TenseMatrixModal } from './components/TenseMatrixModal';
import { WordOrderModal } from './components/WordOrderModal';
import { FACE_VISUALS, LEVELS, POS_META, TENSE_THEMES } from './data/levels';
import {
  analyzeShelf,
  getActiveFace,
  getDefaultFace,
  isCubeRotatable,
} from './engine/grammarAnalyzer';
import { CubeDef, PlacedCubeState, TenseLevel } from './types';
import {
  playCubeReject,
  playCubeSnap,
  playCubeTick,
  playLevelWin,
  setSoundEnabled,
  speakEnglish,
} from './utils/sound';
import { initTelegramMiniApp, tgHapticSnap } from './utils/telegram';

interface DragSession {
  cube: CubeDef;
  pointerType: string;
  startX: number;
  startY: number;
  x: number;
  y: number;
  isDragging: boolean;
  scrolled: boolean;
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
  const [drag, setDrag] = useState<DragSession | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [rejectedSlotId, setRejectedSlotId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [hideHints, setHideHints] = useState(false);
  const [wordOrderOpen, setWordOrderOpen] = useState(false);
  const [tenseMatrixOpen, setTenseMatrixOpen] = useState(false);
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : true
  );

  const rejectTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const prevSolvedRef = useRef(false);

  const level = LEVELS[levelIdx];
  const theme = TENSE_THEMES[level.targetTense];
  const cubeMap = useMemo(
    () => new Map(level.cubes.map((c) => [c.id, c])),
    [level]
  );

  const analysis = useMemo(() => analyzeShelf(level, placed), [level, placed]);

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

  useEffect(() => {
    if (analysis.isSolved && !prevSolvedRef.current) {
      playLevelWin();
      setCompletedIds((prev) =>
        prev.includes(level.id) ? prev : [...prev, level.id]
      );
      setFocusedSlotId(null);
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

  const showReject = useCallback((slotId: string | null, reason: string) => {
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
        const cubePosLabel = POS_META[cube.pos].labelRu.toLowerCase();
        const slotPosLabel = POS_META[slot.pos].labelRu.toLowerCase();
        const defaultText = getDefaultFace(cube).text;
        showReject(
          slotId,
          `«${defaultText}» (${cubePosLabel}) не подойдёт в «${slot.label}» — сюда нужно «${slotPosLabel}»`
        );
        return;
      }

      clearReject();
      const initialState: PlacedCubeState = {
        cubeId: cube.id,
        tenseLevel: 0,
        formIndex: 0,
      };
      const activeFace = getActiveFace(cube, initialState);
      playCubeSnap(activeFace.tense === level.targetTense);

      setPlaced((prev) => {
        const next: Record<string, PlacedCubeState> = {};
        for (const [k, v] of Object.entries(prev)) {
          if (v.cubeId !== cube.id) {
            next[k] = v;
          }
        }
        next[slotId] = initialState;
        return next;
      });

      const needsSpin =
        isCubeRotatable(cube) &&
        (slot.expectedCubeId === cube.id
          ? activeFace.text.toLowerCase() !== slot.expectedFaceText.toLowerCase()
          : Boolean(slot.tenseCarrier));

      setFocusedSlotId(needsSpin ? slotId : null);
    },
    [level, showReject, clearReject]
  );

  const handleQuickTapCube = useCallback(
    (cube: CubeDef) => {
      clearReject();

      if (focusedSlotId) {
        const focusedSlot = level.slots.find((s) => s.id === focusedSlotId);
        if (focusedSlot && focusedSlot.pos === cube.pos) {
          placeCubeInSlot(cube, focusedSlot.id);
          return;
        }
      }

      const compatibleEmpty = level.slots.filter(
        (s) => s.pos === cube.pos && !placed[s.id]
      );
      if (compatibleEmpty.length > 0) {
        // If multiple slots share the same POS (e.g., split-aux questions 'Will' + 'be'/'have'),
        // smartly snap into the matching slot on quick-tap!
        const preferred =
          compatibleEmpty.find((s) => s.expectedCubeId === cube.id) ?? compatibleEmpty[0];
        placeCubeInSlot(cube, preferred.id);
        return;
      }

      const compatibleAny = level.slots.filter((s) => s.pos === cube.pos);
      if (compatibleAny.length > 0) {
        const preferred =
          compatibleAny.find((s) => s.expectedCubeId === cube.id) ?? compatibleAny[0];
        placeCubeInSlot(cube, preferred.id);
        return;
      }

      // Cube belongs to a part of speech that isn't used in this phrase
      showReject(
        null,
        `В этой фразе нет полочки для «${POS_META[cube.pos].shortRu}»`
      );
    },
    [level, placed, focusedSlotId, placeCubeInSlot, clearReject, showReject]
  );

  const dragActive = Boolean(drag);

  // Touch-friendly column scroll + tap + hold-to-drag (and instant mouse drag)
  useEffect(() => {
    if (!dragActive) return;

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

    const clearHold = () => {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };

    const initial = dragRef.current;
    if (initial && initial.pointerType === 'touch' && !initial.isDragging) {
      clearHold();
      holdTimerRef.current = window.setTimeout(() => {
        holdTimerRef.current = null;
        const cur = dragRef.current;
        if (cur && !cur.scrolled) {
          tgHapticSnap(false);
          const next = { ...cur, isDragging: true };
          dragRef.current = next;
          setDrag(next);
        }
      }, 170);
    }

    const handleMove = (e: PointerEvent) => {
      const cur = dragRef.current;
      if (!cur) return;
      const dx = e.clientX - cur.startX;
      const dy = e.clientY - cur.startY;
      const dist = Math.hypot(dx, dy);

      if (cur.pointerType === 'touch') {
        if (!cur.isDragging) {
          if (dist > 9) {
            clearHold();
            dragRef.current = null;
            setDrag(null);
          }
          return;
        }
        setHoveredSlotId(findSlotAtPoint(e.clientX, e.clientY));
        const next = { ...cur, x: e.clientX, y: e.clientY };
        dragRef.current = next;
        setDrag(next);
      } else {
        const movedEnough = cur.isDragging || dist > 8;
        if (movedEnough) {
          setHoveredSlotId(findSlotAtPoint(e.clientX, e.clientY));
          const next = { ...cur, x: e.clientX, y: e.clientY, isDragging: true };
          dragRef.current = next;
          setDrag(next);
        }
      }
    };

    const handleTouchMovePrevent = (e: TouchEvent) => {
      if (dragRef.current?.isDragging) {
        e.preventDefault();
      }
    };

    const handleUp = (e: PointerEvent) => {
      clearHold();
      const cur = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      setHoveredSlotId(null);

      if (!cur) return;
      const dx = e.clientX - cur.startX;
      const dy = e.clientY - cur.startY;
      const dist = Math.hypot(dx, dy);

      if (cur.isDragging) {
        const slotId = findSlotAtPoint(e.clientX, e.clientY);
        if (slotId) {
          placeCubeInSlot(cur.cube, slotId);
        }
      } else if (!cur.scrolled && dist <= 10) {
        handleQuickTapCube(cur.cube);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMovePrevent, { passive: false });
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);

    return () => {
      clearHold();
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('touchmove', handleTouchMovePrevent);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [dragActive, placeCubeInSlot, handleQuickTapCube]);

  const handleCubePointerDown = (e: React.PointerEvent, cube: CubeDef) => {
    if (analysis.isSolved) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.pointerType === 'mouse') {
      e.preventDefault();
    }
    const session: DragSession = {
      cube,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      isDragging: false,
      scrolled: false,
    };
    dragRef.current = session;
    setDrag(session);
  };

  const handleTapEmptySlot = (slotId: string) => {
    if (analysis.isSolved) return;
    clearReject();
    if (focusedSlotId === slotId) {
      setFocusedSlotId(null);
    } else {
      playCubeTick(false);
      setFocusedSlotId(slotId);
    }
  };

  const handleTapPlacedSlot = (slotId: string) => {
    if (analysis.isSolved) return;
    clearReject();
    if (focusedSlotId === slotId) {
      setFocusedSlotId(null);
      return;
    }
    playCubeTick(false);
    setFocusedSlotId(slotId);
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

  const handleChangeSlotCubeState = (
    slotId: string,
    nextLevel: TenseLevel,
    nextFormIndex: number
  ) => {
    clearReject();
    setPlaced((prev) => {
      const current = prev[slotId];
      if (!current) return prev;
      const cube = cubeMap.get(current.cubeId);
      if (cube) {
        const nextFace = getActiveFace(cube, {
          tenseLevel: nextLevel,
          formIndex: nextFormIndex,
        });
        playCubeTick(nextFace.tense === level.targetTense);
      }
      return {
        ...prev,
        [slotId]: {
          ...current,
          tenseLevel: nextLevel,
          formIndex: nextFormIndex,
        },
      };
    });
  };

  const switchLevel = (nextIdx: number) => {
    prevSolvedRef.current = false;
    setLevelIdx(nextIdx);
    setPlaced({});
    setFocusedSlotId(null);
    setHoveredSlotId(null);
    clearReject();
  };

  const resetCurrentLevel = () => {
    prevSolvedRef.current = false;
    setPlaced({});
    setFocusedSlotId(null);
    clearReject();
    playCubeTick(false);
  };

  const ghostFace = drag?.isDragging ? getDefaultFace(drag.cube) : null;
  const ghostVisual = ghostFace ? FACE_VISUALS[ghostFace.tense] : null;

  // Sentences belonging to the currently active tense (e.g., 3 examples for Past Simple)
  const tenseSiblingLevels = useMemo(
    () =>
      LEVELS.map((lv, idx) => ({ lv, idx })).filter(
        ({ lv }) => lv.tenseId === level.tenseId
      ),
    [level.tenseId]
  );

  // Opposite sentenceType (statement <-> question) within the exact same tense!
  const oppositeTypeSibling = useMemo(() => {
    const wantedType = level.sentenceType === 'question' ? 'statement' : 'question';
    return tenseSiblingLevels.find(({ lv }) => lv.sentenceType === wantedType) ?? null;
  }, [tenseSiblingLevels, level.sentenceType]);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#07090F] text-slate-100">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[340px] opacity-35 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(65% 70% at 50% 0%, ${theme.glowRgba} 0%, transparent 100%)`,
        }}
      />

      <div
        className="relative mx-auto flex h-full w-full max-w-4xl flex-col gap-2 px-2.5 sm:gap-3 sm:px-5"
        style={{
          paddingTop: 'max(0.5rem, calc(var(--tg-safe-top, 0px) + 0.35rem))',
          paddingBottom: 'max(0.5rem, calc(var(--tg-safe-bottom, 0px) + 0.35rem))',
        }}
      >
        {/* 1. COMPACT SINGLE-ROW TOP HEADER */}
        <header className="flex h-9 shrink-0 items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <img src="./cube-icon.svg" alt="CUBE" className="h-6 w-6 rounded-md" />
            <span className="font-display text-sm font-bold tracking-tight text-white hidden sm:inline">
              CUBE
            </span>
          </div>

          {/* Clean Current-Tense Phrase Switcher (Prev | 1 · 2 · 3 | Next) */}
          <nav
            aria-label="Выбор фразы"
            className="flex min-w-0 flex-1 items-center justify-center gap-1"
          >
            <button
              type="button"
              onClick={() => switchLevel((levelIdx - 1 + LEVELS.length) % LEVELS.length)}
              aria-label="Предыдущая фраза"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/[0.03] text-slate-400 transition hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-1">
              {tenseSiblingLevels.map(({ lv, idx }, localIdx) => {
                const isCurrent = idx === levelIdx;
                const isDone = completedIds.includes(lv.id);
                return (
                  <button
                    key={lv.id}
                    type="button"
                    onClick={() => switchLevel(idx)}
                    title={lv.ruPhrase}
                    className={`flex h-7 min-w-[32px] items-center justify-center gap-0.5 rounded-lg border px-2 text-[11px] font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? 'text-white'
                        : 'border-white/8 bg-white/[0.03] text-slate-400 hover:bg-white/[0.08]'
                    }`}
                    style={
                      isCurrent
                        ? {
                            borderColor: theme.borderHex,
                            backgroundColor: theme.softBg,
                            boxShadow: `0 0 12px ${theme.glowRgba.replace('0.58', '0.32').replace('0.56', '0.32')}`,
                          }
                        : undefined
                    }
                  >
                    <span>{localIdx + 1}</span>
                    {isDone && <Check className="h-2.5 w-2.5 text-emerald-400" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => switchLevel((levelIdx + 1) % LEVELS.length)}
              aria-label="Следующая фраза"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/[0.03] text-slate-400 transition hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <span className="ml-1 hidden sm:inline text-[10px] font-semibold text-slate-500">
              {completedIds.length}/{LEVELS.length}
            </span>
          </nav>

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
              onClick={() => setWordOrderOpen(true)}
              aria-label="Почему такой порядок слов?"
              title="Почему такой порядок слов?"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 active:scale-90 cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* 2. GLOWING RUSSIAN PHRASE CARD (Tense Pill -> 3x4 Matrix · . <-> ? Flipper!) */}
        <PhraseCard
          level={level}
          analysis={analysis}
          hideHints={hideHints}
          canToggleSentenceType={Boolean(oppositeTypeSibling)}
          onToggleHideHints={() => setHideHints((h) => !h)}
          onOpenTenseMatrix={() => setTenseMatrixOpen(true)}
          onToggleSentenceType={() => {
            if (oppositeTypeSibling) {
              playCubeTick(false);
              switchLevel(oppositeTypeSibling.idx);
            }
          }}
        />

        {/* 3. MAGNETIC 3D SENTENCE SHELF */}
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
          onChangeSlotCubeState={handleChangeSlotCubeState}
          compact={compact}
        />

        {/* 4. ACTIVE ALERT / GRAMMAR FEEDBACK ONLY (0px height when idle!) */}
        {(rejectReason || (analysis.hint && analysis.hint.kind !== 'solved')) && (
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
            ) : null}
          </div>
        )}

        {/* 5. SMART THUMB-ZONE BOTTOM DOCK (Vertical POS Columns / Hero 3D Cube / Victory) */}
        <BottomDock
          level={level}
          placed={placed}
          analysis={analysis}
          focusedSlotId={focusedSlotId}
          draggingCubeId={drag?.isDragging ? drag.cube.id : null}
          hideHints={hideHints}
          hasNextLevel={levelIdx + 1 < LEVELS.length}
          onCubePointerDown={handleCubePointerDown}
          onChangeSlotCubeState={handleChangeSlotCubeState}
          onRemoveSlot={handleRemoveSlot}
          onReturnPlacedCube={handleReturnPlacedCube}
          onCloseFocus={() => setFocusedSlotId(null)}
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

      <WordOrderModal
        open={wordOrderOpen}
        level={level}
        onClose={() => setWordOrderOpen(false)}
        onOpenTenseMatrix={() => setTenseMatrixOpen(true)}
      />

      <TenseMatrixModal
        open={tenseMatrixOpen}
        currentLevel={level}
        completedIds={completedIds}
        onClose={() => setTenseMatrixOpen(false)}
        onSelectLevelIndex={switchLevel}
      />
    </div>
  );
}

export default App;
