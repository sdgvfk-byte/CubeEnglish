import React, { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { FACE_VISUALS } from '../data/levels';
import {
  canStepVertical,
  getActiveFace,
  getFormsAtLevel,
} from '../engine/grammarAnalyzer';
import { CubeDef, CubeFace, Tense, TenseLevel } from '../types';

interface HeroCube3DProps {
  cube: CubeDef;
  tenseLevel: TenseLevel;
  formIndex: number;
  targetTense: Tense;
  onChangeCubeState: (nextLevel: TenseLevel, nextFormIndex: number) => void;
  /** External trigger counter+direction when user taps Time Rail or Form Pills */
  externalAnim?: {
    id: number;
    axis: 'x' | 'y';
    dir: -1 | 1;
    nextLevel: TenseLevel;
    nextFormIndex: number;
  } | null;
}

const SNAP_MS = 210;

function renderFaceContent(face: CubeFace | null, isEndStop: boolean, stopLabel?: string) {
  if (!face || isEndStop) {
    return (
      <div className="flex flex-col items-center justify-center opacity-55">
        <Lock className="h-5 w-5 text-slate-400" />
        {stopLabel && (
          <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            {stopLabel}
          </span>
        )}
      </div>
    );
  }

  const vis = FACE_VISUALS[face.tense];
  const isColored =
    face.tense === 'past' ||
    face.tense === 'present' ||
    face.tense === 'future' ||
    face.tense === 'continuous';

  const textSize =
    face.text.length >= 12
      ? 'text-[13px] leading-tight'
      : face.text.length >= 9
        ? 'text-[16px] leading-tight'
        : face.text.length >= 7
          ? 'text-[19px] leading-none'
          : 'text-[25px] leading-none';

  return (
    <>
      <span
        className={`font-display font-bold tracking-tight text-center ${textSize}`}
        style={{
          color: vis.text,
          textShadow: isColored
            ? `0 0 18px ${vis.puddle}`
            : '0 2px 4px rgba(0,0,0,0.65)',
        }}
      >
        {face.text}
      </span>
      {face.tag && (
        <span
          className="mt-2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider leading-none"
          style={{
            backgroundColor: vis.tagBg,
            color: vis.tagText,
          }}
        >
          {face.tag}
        </span>
      )}
    </>
  );
}

/**
 * True 2-Axis Square 3D Physical Cube (112x112x112):
 * Real-world physical cube orientation:
 * - TOP face    = Future (+1, Red)    -> swipe DOWN (top-to-bottom) rolls top face to front
 * - FRONT face  = Present (0, Yellow) -> default center
 * - BOTTOM face = Past (-1, Blue)     -> swipe UP (bottom-to-top) rolls bottom face to front
 * Bounded on vertical time axis with elastic rubber-band stops.
 * - LEFT / RIGHT = smooth carousel across forms WITHIN the active time layer.
 */
export const HeroCube3D: React.FC<HeroCube3DProps> = ({
  cube,
  tenseLevel,
  formIndex,
  targetTense,
  onChangeCubeState,
  externalAnim,
}) => {
  const S = 112;
  const half = S / 2;

  const [angleX, setAngleX] = useState(0);
  const [angleY, setAngleY] = useState(0);
  const [animating, setAnimating] = useState(false);

  const dragRef = useRef<{
    startX: number;
    startY: number;
    axis: 'x' | 'y' | null;
    dragging: boolean;
  }>({ startX: 0, startY: 0, axis: null, dragging: false });

  const commitTimerRef = useRef<number | null>(null);
  const pendingCommitRef = useRef<{ level: TenseLevel; form: number } | null>(null);
  const lastExtIdRef = useRef<number>(0);

  const activeFace = getActiveFace(cube, { tenseLevel, formIndex });
  const activeVisual = FACE_VISUALS[activeFace.tense];
  const isTargetMatch = activeFace.tense === targetTense;

  const currentForms = getFormsAtLevel(cube, tenseLevel);
  const hasHorizForms = currentForms.length > 1;

  // Real physical cube faces around active (tenseLevel, formIndex):
  // - TOP face (rotateX +90deg) = Upper tense (Future +1 when at Present).
  //   Swiping DOWN (dy > 0 -> angleX = -90deg) rolls the TOP face down into front view!
  const canRollDownToUpper = canStepVertical(cube, tenseLevel, 1);
  const topFace: CubeFace | null = canRollDownToUpper
    ? getFormsAtLevel(cube, (tenseLevel + 1) as TenseLevel)[0] ?? null
    : null;

  // - BOTTOM face (rotateX -90deg) = Lower tense (Past -1 when at Present).
  //   Swiping UP (dy < 0 -> angleX = +90deg) rolls the BOTTOM face up into front view!
  const canRollUpToLower = canStepVertical(cube, tenseLevel, -1);
  const bottomFace: CubeFace | null = canRollUpToLower
    ? getFormsAtLevel(cube, (tenseLevel - 1) as TenseLevel)[0] ?? null
    : null;

  // Swipe LEFT (dx < 0) -> angleY goes -90 -> reveals right face (rotateY(+90deg)) = next horizontal form
  const nextHorizIdx = hasHorizForms ? (formIndex + 1) % currentForms.length : formIndex;
  const rightFace: CubeFace | null = hasHorizForms ? currentForms[nextHorizIdx] : null;

  // Swipe RIGHT (dx > 0) -> angleY goes +90 -> reveals left face (rotateY(-90deg)) = prev horizontal form
  const prevHorizIdx = hasHorizForms
    ? (formIndex - 1 + currentForms.length) % currentForms.length
    : formIndex;
  const leftFace: CubeFace | null = hasHorizForms ? currentForms[prevHorizIdx] : null;

  const flushPendingCommit = () => {
    if (commitTimerRef.current) {
      window.clearTimeout(commitTimerRef.current);
      commitTimerRef.current = null;
    }
    if (pendingCommitRef.current) {
      const { level, form } = pendingCommitRef.current;
      pendingCommitRef.current = null;
      setAnimating(false);
      setAngleX(0);
      setAngleY(0);
      onChangeCubeState(level, form);
    }
  };

  useEffect(() => {
    return () => {
      if (commitTimerRef.current) window.clearTimeout(commitTimerRef.current);
    };
  }, []);

  const triggerSnapCommit = (
    targetX: number,
    targetY: number,
    nextLevel: TenseLevel,
    nextForm: number
  ) => {
    setAnimating(true);
    setAngleX(targetX);
    setAngleY(targetY);
    pendingCommitRef.current = { level: nextLevel, form: nextForm };

    commitTimerRef.current = window.setTimeout(() => {
      commitTimerRef.current = null;
      const pending = pendingCommitRef.current;
      pendingCommitRef.current = null;
      setAnimating(false);
      setAngleX(0);
      setAngleY(0);
      if (pending) {
        onChangeCubeState(pending.level, pending.form);
      }
    }, SNAP_MS);
  };

  // Support smooth 90deg animation when triggered externally by Time Rail / Form Pills
  useEffect(() => {
    if (!externalAnim || externalAnim.id === lastExtIdRef.current) return;
    lastExtIdRef.current = externalAnim.id;
    flushPendingCommit();
    if (externalAnim.axis === 'x') {
      // dir +1 = going to upper tense (Future, on TOP face) -> roll TOP face DOWN (angleX = -90)
      // dir -1 = going to lower tense (Past, on BOTTOM face) -> roll BOTTOM face UP (angleX = +90)
      triggerSnapCommit(
        externalAnim.dir === 1 ? -90 : 90,
        0,
        externalAnim.nextLevel,
        externalAnim.nextFormIndex
      );
    } else {
      // dir +1 = next form (swipe left) -> angleY = -90; dir -1 = prev form (swipe right) -> angleY = +90
      triggerSnapCommit(
        0,
        externalAnim.dir === 1 ? -90 : 90,
        externalAnim.nextLevel,
        externalAnim.nextFormIndex
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalAnim]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    flushPendingCommit();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      axis: null,
      dragging: true,
    };
    setAnimating(false);
    setAngleX(0);
    setAngleY(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d.dragging) return;
    e.stopPropagation();

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    // Lock gesture axis once thumb moves >= 7px so vertical & horizontal never fight
    if (!d.axis && Math.hypot(dx, dy) >= 7) {
      d.axis = Math.abs(dy) >= Math.abs(dx) ? 'x' : 'y';
    }

    if (d.axis === 'x') {
      // Physical cube roll:
      // dy < 0 (finger UP) rolls BOTTOM face (Past -1) up into front (angleX > 0)
      // dy > 0 (finger DOWN) rolls TOP face (Future +1) down into front (angleX < 0)
      const swipingUp = dy < 0;
      const allowed = swipingUp ? canRollUpToLower : canRollDownToUpper;
      if (allowed) {
        const clamped = Math.max(-92, Math.min(92, -dy * 1.1));
        setAngleX(clamped);
      } else {
        const damped = Math.max(-26, Math.min(26, -dy * 0.24));
        setAngleX(damped);
      }
      setAngleY(0);
    } else if (d.axis === 'y') {
      // Horizontal drag -> Forms inside active tense
      if (hasHorizForms) {
        const clamped = Math.max(-92, Math.min(92, dx * 1.1));
        setAngleY(clamped);
      } else {
        const damped = Math.max(-24, Math.min(24, dx * 0.22));
        setAngleY(damped);
      }
      setAngleX(0);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d.dragging) return;
    e.stopPropagation();
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const lockedAxis = d.axis;
    dragRef.current = { startX: 0, startY: 0, axis: null, dragging: false };

    if (lockedAxis === 'x') {
      if (dy <= -18 && canRollUpToLower) {
        // Swipe bottom-to-top (UP) -> opens BOTTOM face (Past / lower tense -1)
        triggerSnapCommit(90, 0, (tenseLevel - 1) as TenseLevel, 0);
        return;
      }
      if (dy >= 18 && canRollDownToUpper) {
        // Swipe top-to-bottom (DOWN) -> opens TOP face (Future / upper tense +1)
        triggerSnapCommit(-90, 0, (tenseLevel + 1) as TenseLevel, 0);
        return;
      }
    } else if (lockedAxis === 'y' && hasHorizForms) {
      if (dx <= -18) {
        // Swipe LEFT -> next horizontal form
        triggerSnapCommit(0, -90, tenseLevel, nextHorizIdx);
        return;
      }
      if (dx >= 18) {
        // Swipe RIGHT -> prev horizontal form
        triggerSnapCommit(0, 90, tenseLevel, prevHorizIdx);
        return;
      }
    }

    // Bounce back elastically if below threshold or hit bounded end-stop
    setAnimating(true);
    setAngleX(0);
    setAngleY(0);
  };

  const faceStyle = (face: CubeFace | null, isFront = false): React.CSSProperties => {
    if (!face) {
      return {
        background: 'linear-gradient(160deg, #161d2e 0%, #0b0f1b 100%)',
        border: '1.5px solid rgba(148, 163, 184, 0.2)',
        boxShadow: 'inset 0 0 16px rgba(0, 0, 0, 0.65)',
      };
    }
    const vis = FACE_VISUALS[face.tense];
    return {
      background: vis.surface,
      border: `2px solid ${vis.border}`,
      boxShadow: isFront
        ? vis.glow
        : `0 0 14px ${vis.puddle}, inset 0 0 12px rgba(0,0,0,0.35)`,
    };
  };

  return (
    <div
      className="relative flex items-center justify-center touch-none cursor-grab active:cursor-grabbing px-3 py-2"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Neon Glow Reflection Pool Beneath the Cube */}
      <div
        className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full blur-xl transition-all duration-300"
        style={{
          width: S * 1.15,
          height: 24,
          backgroundColor: activeVisual.puddle,
          opacity: isTargetMatch ? 1 : 0.72,
        }}
      />

      {/* True Square 3D Cube Viewport */}
      <div className="cube-scene-hero relative" style={{ width: S, height: S }}>
        <div
          className="cube-body"
          style={{
            width: S,
            height: S,
            transform: `translateZ(-${half}px) rotateX(${angleX}deg) rotateY(${angleY}deg)`,
            transition: animating
              ? `transform ${SNAP_MS}ms cubic-bezier(0.2, 1.18, 0.32, 1)`
              : 'none',
          }}
        >
          {/* FRONT: Active (tenseLevel, formIndex) */}
          <div
            className="cube-face rounded-[18px] px-2.5"
            style={{
              transform: `rotateX(0deg) translateZ(${half}px)`,
              ...faceStyle(activeFace, true),
            }}
          >
            {renderFaceContent(activeFace, false)}
          </div>

          {/* BOTTOM (rotateX -90): Opens on Swipe bottom-to-top (Past / lower tense -1) */}
          <div
            className="cube-face rounded-[18px] px-2.5"
            style={{
              transform: `rotateX(-90deg) translateZ(${half}px)`,
              ...faceStyle(bottomFace),
            }}
          >
            {renderFaceContent(bottomFace, !canRollUpToLower, 'Предел')}
          </div>

          {/* TOP (rotateX +90): Opens on Swipe top-to-bottom (Future / upper tense +1) */}
          <div
            className="cube-face rounded-[18px] px-2.5"
            style={{
              transform: `rotateX(90deg) translateZ(${half}px)`,
              ...faceStyle(topFace),
            }}
          >
            {renderFaceContent(topFace, !canRollDownToUpper, 'Предел')}
          </div>

          {/* RIGHT (rotateY +90): Enters on Swipe LEFT ← (Next form inside current tense) */}
          <div
            className="cube-face rounded-[18px] px-2.5"
            style={{
              transform: `rotateY(90deg) translateZ(${half}px)`,
              ...faceStyle(rightFace),
            }}
          >
            {renderFaceContent(rightFace, !hasHorizForms, '1 форма')}
          </div>

          {/* LEFT (rotateY -90): Enters on Swipe RIGHT → (Prev form inside current tense) */}
          <div
            className="cube-face rounded-[18px] px-2.5"
            style={{
              transform: `rotateY(-90deg) translateZ(${half}px)`,
              ...faceStyle(leftFace),
            }}
          >
            {renderFaceContent(leftFace, !hasHorizForms, '1 форма')}
          </div>

          {/* BACK (sealed solid cube) */}
          <div
            className="cube-face rounded-[18px]"
            style={{
              transform: `rotateY(180deg) translateZ(${half}px)`,
              background: '#0b0f1b',
              border: '1.5px solid rgba(148,163,184,0.18)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
