import React, { useRef, useState } from 'react';
import { FACE_VISUALS } from '../data/levels';
import {
  canStepVertical,
  getActiveFace,
  getFormsAtLevel,
  isCubeRotatable,
} from '../engine/grammarAnalyzer';
import { CubeDef, Tense, TenseLevel } from '../types';

interface ShelfCube3DProps {
  cube: CubeDef;
  tenseLevel: TenseLevel;
  formIndex: number;
  onChangeCubeState: (nextLevel: TenseLevel, nextFormIndex: number) => void;
  onTapCube: () => void;
  targetTense: Tense;
  isFocused: boolean;
  isSolved: boolean;
  needsAttention: boolean;
  compact: boolean;
  capitalize?: boolean;
}

/**
 * Compact 2-axis tactile 3D cube on the sentence shelf.
 * Physical cube orientation:
 * - TOP face = Future (+1) -> swipe top-to-bottom (DOWN) rolls it to front
 * - BOTTOM face = Past (-1) -> swipe bottom-to-top (UP) rolls it to front
 * - LEFT / RIGHT -> switches forms inside active tense
 * - Quick tap -> opens large 2-axis Hero 3D Cube in bottom dock
 */
export const ShelfCube3D: React.FC<ShelfCube3DProps> = ({
  cube,
  tenseLevel,
  formIndex,
  onChangeCubeState,
  onTapCube,
  targetTense,
  isFocused,
  isSolved,
  needsAttention,
  compact,
  capitalize = false,
}) => {
  const rotatable = isCubeRotatable(cube);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startRef = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);

  const W = compact ? 72 : 94;
  const H = compact ? 50 : 64;

  const activeFace = getActiveFace(cube, { tenseLevel, formIndex });
  const activeVisual = FACE_VISUALS[activeFace.tense];

  // Physical cube faces:
  // Top face = Future (+1), opened by dragging top-to-bottom (dy > 0)
  // Bottom face = Past (-1), opened by dragging bottom-to-top (dy < 0)
  const canRollDownToUpper = canStepVertical(cube, tenseLevel, 1);
  const canRollUpToLower = canStepVertical(cube, tenseLevel, -1);
  const currentForms = getFormsAtLevel(cube, tenseLevel);
  const hasHorizForms = currentForms.length > 1;

  const topFace = canRollDownToUpper
    ? getFormsAtLevel(cube, (tenseLevel + 1) as TenseLevel)[0]
    : null;
  const bottomFace = canRollUpToLower
    ? getFormsAtLevel(cube, (tenseLevel - 1) as TenseLevel)[0]
    : null;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isSolved) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY, axis: null };
    setIsDragging(true);
    setTiltX(0);
    setTiltY(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !startRef.current || !rotatable) return;
    e.stopPropagation();
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;

    if (!startRef.current.axis && Math.hypot(dx, dy) >= 7) {
      startRef.current.axis = Math.abs(dy) >= Math.abs(dx) ? 'x' : 'y';
    }

    if (startRef.current.axis === 'x') {
      const allowed = dy < 0 ? canRollUpToLower : canRollDownToUpper;
      const factor = allowed ? 0.65 : 0.18;
      setTiltX(Math.max(-34, Math.min(34, -dy * factor)));
      setTiltY(0);
    } else if (startRef.current.axis === 'y') {
      const factor = hasHorizForms ? 0.65 : 0.18;
      setTiltY(Math.max(-34, Math.min(34, dx * factor)));
      setTiltX(0);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !startRef.current) return;
    e.stopPropagation();
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    const axis = startRef.current.axis;
    startRef.current = null;
    setIsDragging(false);
    setTiltX(0);
    setTiltY(0);

    if (rotatable && axis === 'x') {
      if (dy <= -16 && canRollUpToLower) {
        // Swipe bottom-to-top -> opens BOTTOM face (Past / lower tense -1)
        onChangeCubeState((tenseLevel - 1) as TenseLevel, 0);
        return;
      }
      if (dy >= 16 && canRollDownToUpper) {
        // Swipe top-to-bottom -> opens TOP face (Future / upper tense +1)
        onChangeCubeState((tenseLevel + 1) as TenseLevel, 0);
        return;
      }
      return;
    }

    if (rotatable && axis === 'y') {
      if (hasHorizForms && Math.abs(dx) >= 16) {
        const delta = dx < 0 ? 1 : -1;
        const nextIdx = (formIndex + delta + currentForms.length) % currentForms.length;
        onChangeCubeState(tenseLevel, nextIdx);
      }
      return;
    }

    if (Math.hypot(dx, dy) < 12) {
      onTapCube();
    }
  };

  const isColored =
    activeFace.tense === 'past' ||
    activeFace.tense === 'present' ||
    activeFace.tense === 'future' ||
    activeFace.tense === 'continuous';

  const displayText = capitalize
    ? activeFace.text.charAt(0).toUpperCase() + activeFace.text.slice(1)
    : activeFace.text;

  const fontSize =
    displayText.length >= 12
      ? 'text-[9.5px] leading-[1.08]'
      : displayText.length >= 9
        ? 'text-[11px] leading-tight'
        : displayText.length >= 7
          ? 'text-[12.5px] leading-none'
          : compact
            ? 'text-[15px] leading-none'
            : 'text-[17px] leading-none';

  return (
    <div
      className={`relative flex flex-col items-center ${
        rotatable && !isSolved ? 'cursor-grab touch-none' : 'cursor-pointer'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Top Face Peek Bar (Red Future sits on top of the cube!) */}
      <div className="h-[3px] mb-[2px] flex items-center justify-center">
        {topFace && (
          <div
            className="h-[3px] w-8 rounded-full transition-all duration-300"
            style={{
              backgroundColor: FACE_VISUALS[topFace.tense].border,
              opacity: needsAttention ? 0.9 : 0.48,
            }}
          />
        )}
      </div>

      {/* 3D Tilt Block */}
      <div className="cube-scene-shelf relative" style={{ width: W, height: H }}>
        <div
          className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full blur-md transition-all duration-300"
          style={{
            width: W * 0.86,
            height: 11,
            backgroundColor: activeVisual.puddle,
            opacity:
              isSolved || activeFace.tense === targetTense || isFocused ? 0.95 : 0.55,
          }}
        />

        <div
          className="cube-face rounded-[12px] px-1.5"
          style={{
            width: W,
            height: H,
            background: activeVisual.surface,
            border: `1.5px solid ${isFocused ? '#FFFFFF' : activeVisual.border}`,
            boxShadow: `${activeVisual.glow}, 0 3px 0 rgba(4, 7, 15, 0.88)`,
            transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
            transition: isDragging
              ? 'none'
              : 'transform 260ms cubic-bezier(0.2, 1.24, 0.34, 1), box-shadow 260ms ease',
          }}
        >
          <span
            className={`font-display font-bold tracking-tight text-center ${fontSize}`}
            style={{
              color: activeVisual.text,
              textShadow: isColored
                ? `0 0 12px ${activeVisual.puddle}`
                : '0 1px 2px rgba(0,0,0,0.6)',
            }}
          >
            {displayText}
          </span>

          {/* Bottom horizontal pips ONLY when active tense has multiple forms (swipe ← →) */}
          {hasHorizForms ? (
            <div className="mt-1.5 flex items-center gap-1">
              {currentForms.map((_, i) => (
                <span
                  key={i}
                  className="block rounded-full transition-all"
                  style={{
                    width: i === formIndex ? 8 : 3.5,
                    height: 3.5,
                    backgroundColor:
                      i === formIndex
                        ? activeVisual.tagText
                        : 'rgba(255, 255, 255, 0.28)',
                  }}
                />
              ))}
            </div>
          ) : activeFace.tag ? (
            <span
              className="mt-1 rounded-full px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wider leading-none"
              style={{
                backgroundColor: activeVisual.tagBg,
                color: activeVisual.tagText,
              }}
            >
              {activeFace.tag}
            </span>
          ) : null}
        </div>
      </div>

      {/* Bottom Face Peek Bar (Blue Past sits on bottom of the cube!) */}
      <div className="h-[3px] mt-[2px] flex items-center justify-center">
        {bottomFace && (
          <div
            className={`h-[3px] w-8 rounded-full transition-all duration-300 ${
              needsAttention ? 'animate-spin-hint' : ''
            }`}
            style={{
              backgroundColor: FACE_VISUALS[bottomFace.tense].border,
              opacity: needsAttention ? 0.92 : 0.48,
            }}
          />
        )}
      </div>
    </div>
  );
};
