import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FACE_VISUALS } from '../data/levels';
import { getActiveFace } from '../engine/grammarAnalyzer';
import { CubeDef, Tense } from '../types';

const FACE_ANGLES = [0, -90, 180, 90];

interface Cube3DProps {
  cube: CubeDef;
  rotationSteps: number;
  onRotateSteps?: (nextSteps: number) => void;
  targetTense?: Tense;
  size?: 'sm' | 'md';
  interactive?: boolean;
  allowTapRotate?: boolean;
  celebrating?: boolean;
  attentionPulse?: boolean;
}

export const Cube3D: React.FC<Cube3DProps> = ({
  cube,
  rotationSteps,
  onRotateSteps,
  targetTense,
  size = 'md',
  interactive = true,
  allowTapRotate = true,
  celebrating = false,
  attentionPulse = false,
}) => {
  const isRotatable = cube.faces.length > 1 && interactive && Boolean(onRotateSteps);
  const [dragDeltaY, setDragDeltaY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartYRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  // Dimensions of the 3D cuboid (width x height, depth === height for clean 90deg X-rotation)
  const W = size === 'md' ? 96 : 80;
  const H = size === 'md' ? 74 : 62;
  const halfDepth = H / 2;

  const activeFace = getActiveFace(cube, rotationSteps);
  const activeVisual = FACE_VISUALS[activeFace.tense];
  const matchesTarget = targetTense && activeFace.tense === targetTense;

  // Compute live angle during vertical finger swipe:
  // Swiping UP (deltaY < 0) increases rotateX -> brings bottom face up cleanly under finger
  const baseAngle = rotationSteps * 90;
  const liveAngle = isDragging ? baseAngle - dragDeltaY * 1.25 : baseAngle;

  const stepRotate = (delta: number) => {
    if (!onRotateSteps || cube.faces.length <= 1) return;
    onRotateSteps(rotationSteps + delta);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isRotatable) return;
    // Ignore clicks on explicit chevron buttons
    if ((e.target as HTMLElement).closest('button')) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointerStartYRef.current = e.clientY;
    setDragDeltaY(0);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || pointerStartYRef.current === null) return;
    e.stopPropagation();
    const dy = e.clientY - pointerStartYRef.current;
    // Clamp so single swipe smoothly previews up to ~1.5 faces
    const clamped = Math.max(-130, Math.min(130, dy));
    setDragDeltaY(clamped);
  };

  const finishDrag = (e: React.PointerEvent) => {
    if (!isDragging || pointerStartYRef.current === null) return;
    e.stopPropagation();
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    const dy = e.clientY - pointerStartYRef.current;
    pointerStartYRef.current = null;
    setIsDragging(false);
    setDragDeltaY(0);

    if (!onRotateSteps) return;

    // Tactile flick detection: quick vertical swipe (>= 16px) rotates 1-2 faces;
    // quick tap (< 8px) steps +1 face when not swapping a selected bank cube
    if (Math.abs(dy) >= 16) {
      const stepsDelta =
        Math.abs(dy) >= 105 ? (dy < 0 ? 2 : -2) : dy < 0 ? 1 : -1;
      onRotateSteps(rotationSteps + stepsDelta);
    } else if (Math.abs(dy) < 8 && allowTapRotate) {
      onRotateSteps(rotationSteps + 1);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!isRotatable) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 160) return;
    if (Math.abs(e.deltaY) < 8) return;
    wheelLockRef.current = now;
    stepRotate(e.deltaY > 0 ? 1 : -1);
  };

  // Pad faces to 4 for full closed 3D cube geometry
  const renderedFaces =
    cube.faces.length === 4
      ? cube.faces
      : [cube.faces[0], cube.faces[0], cube.faces[0], cube.faces[0]];

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Subtle UP rotate button for rotatable cubes */}
      {isRotatable ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            stepRotate(-1);
          }}
          aria-label="Повернуть кубик вниз (предыдущая грань)"
          className="mb-1 flex h-5 w-12 items-center justify-center rounded-full bg-white/[0.04] text-slate-400 transition hover:bg-white/12 hover:text-white active:scale-90 cursor-pointer"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
      ) : (
        <div className="mb-1 h-5" />
      )}

      {/* 3D Perspective Viewport */}
      <div
        className={`cube-scene relative ${isRotatable ? 'cursor-ns-resize touch-none' : ''}`}
        style={{ width: W, height: H }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={handleWheel}
        title={isRotatable ? 'Потяни вверх или вниз, чтобы покрутить кубик' : cube.ruHint}
      >
        {/* Ambient neon light puddle beneath cube */}
        <div
          className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full blur-md transition-all duration-300"
          style={{
            width: W * 0.85,
            height: 14,
            backgroundColor: activeVisual.puddle,
            opacity: celebrating ? 1 : matchesTarget ? 0.95 : 0.72,
          }}
        />

        {/* Rotating 3D Cube Body */}
        <div
          className={`cube-body ${attentionPulse ? 'animate-soft-float' : ''}`}
          style={{
            width: W,
            height: H,
            transform: `translateZ(-${halfDepth}px) rotateX(${liveAngle}deg)`,
            transition: isDragging
              ? 'none'
              : 'transform 340ms cubic-bezier(0.2, 1.24, 0.34, 1)',
          }}
        >
          {/* 4 Main Faces (Front, Bottom, Back, Top) */}
          {renderedFaces.map((face, i) => {
            const vis = FACE_VISUALS[face.tense];
            const isFront = cube.faces.length === 1 || ((rotationSteps % 4) + 4) % 4 === i;
            const fontSize =
              face.text.length >= 9
                ? 'text-[13px]'
                : face.text.length >= 7
                  ? 'text-[15px]'
                  : 'text-[18px]';

            const isGlowingTense =
              face.tense === 'past' ||
              face.tense === 'present' ||
              face.tense === 'future' ||
              face.tense === 'continuous';

            return (
              <div
                key={i}
                className="cube-face px-1.5"
                style={{
                  transform: `rotateX(${FACE_ANGLES[i]}deg) translateZ(${halfDepth}px)`,
                  background: vis.surface,
                  border: `1.5px solid ${vis.border}`,
                  boxShadow:
                    isFront || isGlowingTense
                      ? vis.glow
                      : `inset 0 0 12px rgba(0, 0, 0, 0.55)`,
                }}
              >
                {/* Small micro-indicator dots on left/right edge for rotatable cubes */}
                {isRotatable && (
                  <div className="pointer-events-none absolute right-1.5 top-1/2 flex -translate-y-1/2 flex-col gap-[3px] opacity-55">
                    {[0, 1, 2, 3].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className="block rounded-full transition-all"
                        style={{
                          width: dotIdx === i ? 4 : 3,
                          height: dotIdx === i ? 4 : 3,
                          backgroundColor:
                            dotIdx === i ? vis.tagText : 'rgba(255,255,255,0.28)',
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Word Text */}
                <span
                  className={`font-display font-bold tracking-tight leading-none ${fontSize}`}
                  style={{
                    color: vis.text,
                    textShadow:
                      face.tense === 'past' ||
                      face.tense === 'present' ||
                      face.tense === 'future'
                        ? `0 0 14px ${vis.puddle}`
                        : '0 1px 2px rgba(0,0,0,0.6)',
                  }}
                >
                  {face.text}
                </span>

                {/* Form / Tense Mini Tag */}
                {face.tag ? (
                  <span
                    className="mt-1.5 rounded-full px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-wider leading-tight"
                    style={{
                      backgroundColor: vis.tagBg,
                      color: vis.tagText,
                    }}
                  >
                    {face.tag}
                  </span>
                ) : (
                  <span className="mt-1 text-[10px] font-medium text-slate-400/80 leading-none truncate max-w-[84%]">
                    {cube.ruHint}
                  </span>
                )}
              </div>
            );
          })}

          {/* Left & Right End-Caps sealing the solid 3D cube */}
          <div
            className="cube-side-cap"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
            }}
          />
          <div
            className="cube-side-cap"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(90deg) translateZ(${W / 2}px)`,
            }}
          />
        </div>
      </div>

      {/* Subtle DOWN rotate button for rotatable cubes */}
      {isRotatable ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            stepRotate(1);
          }}
          aria-label="Повернуть кубик вверх (следующая грань)"
          className="mt-1 flex h-5 w-12 items-center justify-center rounded-full bg-white/[0.04] text-slate-400 transition hover:bg-white/12 hover:text-white active:scale-90 cursor-pointer"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      ) : (
        <div className="mt-1 h-5" />
      )}
    </div>
  );
};
