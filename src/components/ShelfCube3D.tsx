import React, { useRef, useState } from 'react';
import { FACE_VISUALS } from '../data/levels';
import { getActiveFace } from '../engine/grammarAnalyzer';
import { CubeDef, Tense } from '../types';

const FACE_ANGLES = [0, -90, 180, 90];

interface ShelfCube3DProps {
  cube: CubeDef;
  rotationSteps: number;
  onRotateSteps: (nextSteps: number) => void;
  onTapCube: () => void;
  targetTense: Tense;
  isFocused: boolean;
  isSolved: boolean;
  needsAttention: boolean;
  compact: boolean;
}

/**
 * Compact 3D cube resting on the sentence shelf.
 * - Shows subtle 3D physical thickness (slight tilt + extruded edge + peeking tumbler glow)
 * - Direct vertical swipe spins it 1:1 right on the shelf!
 * - Clean quick tap focuses it in the Hero 3D Spin Stage in the bottom dock!
 */
export const ShelfCube3D: React.FC<ShelfCube3DProps> = ({
  cube,
  rotationSteps,
  onRotateSteps,
  onTapCube,
  targetTense,
  isFocused,
  isSolved,
  needsAttention,
  compact,
}) => {
  const isRotatable = cube.faces.length > 1;
  const [dragDeltaY, setDragDeltaY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startYRef = useRef<number | null>(null);
  const wheelLockRef = useRef(0);

  const W = compact ? 72 : 94;
  const H = compact ? 50 : 64;
  const halfDepth = H / 2;

  const activeFace = getActiveFace(cube, rotationSteps);
  const activeVisual = FACE_VISUALS[activeFace.tense];
  const prevFace = isRotatable ? getActiveFace(cube, rotationSteps - 1) : null;
  const nextFace = isRotatable ? getActiveFace(cube, rotationSteps + 1) : null;

  const baseAngle = rotationSteps * 90;
  const liveAngleX = isDragging ? baseAngle - dragDeltaY * 1.35 : baseAngle;
  // Slight 3/4 perspective tilt on rotatable cubes makes them immediately read as solid 3D blocks!
  const tiltY = isRotatable ? -7 : -3;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isSolved) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    setDragDeltaY(0);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || startYRef.current === null || !isRotatable) return;
    e.stopPropagation();
    const dy = Math.max(-120, Math.min(120, e.clientY - startYRef.current));
    setDragDeltaY(dy);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || startYRef.current === null) return;
    e.stopPropagation();
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    const dy = e.clientY - startYRef.current;
    startYRef.current = null;
    setIsDragging(false);
    setDragDeltaY(0);

    if (isRotatable && Math.abs(dy) >= 16) {
      const stepsDelta = dy < 0 ? 1 : -1;
      onRotateSteps(rotationSteps + stepsDelta);
    } else if (Math.abs(dy) < 12) {
      onTapCube();
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!isRotatable || isSolved) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 140 || Math.abs(e.deltaY) < 6) return;
    wheelLockRef.current = now;
    onRotateSteps(rotationSteps + (e.deltaY > 0 ? 1 : -1));
  };

  const renderedFaces =
    cube.faces.length === 4
      ? cube.faces
      : [cube.faces[0], cube.faces[0], cube.faces[0], cube.faces[0]];

  return (
    <div
      className={`relative flex flex-col items-center ${
        isRotatable && !isSolved ? 'cursor-ns-resize touch-none' : 'cursor-pointer'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* Top Peek Strip hinting rotatable drum face above */}
      {isRotatable && prevFace && (
        <div
          className="pointer-events-none mb-[2px] h-[3px] w-9 rounded-full transition-colors duration-300"
          style={{
            backgroundColor: FACE_VISUALS[prevFace.tense].border,
            opacity: needsAttention ? 0.85 : 0.42,
          }}
        />
      )}

      {/* 3D Perspective Cube Viewport */}
      <div className="cube-scene-shelf relative" style={{ width: W, height: H }}>
        {/* Glow reflection puddle on shelf surface */}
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
          className="cube-body"
          style={{
            width: W,
            height: H,
            transform: `translateZ(-${halfDepth}px) rotateY(${tiltY}deg) rotateX(${liveAngleX}deg)`,
            transition: isDragging
              ? 'none'
              : 'transform 320ms cubic-bezier(0.2, 1.24, 0.34, 1)',
          }}
        >
          {renderedFaces.map((face, i) => {
            const vis = FACE_VISUALS[face.tense];
            const isFront =
              cube.faces.length === 1 || ((rotationSteps % 4) + 4) % 4 === i;
            const isColored =
              face.tense === 'past' ||
              face.tense === 'present' ||
              face.tense === 'future' ||
              face.tense === 'continuous';

            const fontSize =
              face.text.length >= 9
                ? 'text-[12px]'
                : face.text.length >= 7
                  ? 'text-[14px]'
                  : compact
                    ? 'text-[16px]'
                    : 'text-[18px]';

            return (
              <div
                key={i}
                className="cube-face rounded-[13px] px-1.5"
                style={{
                  transform: `rotateX(${FACE_ANGLES[i]}deg) translateZ(${halfDepth}px)`,
                  background: vis.surface,
                  border: `1.5px solid ${
                    isFocused && isFront ? '#FFFFFF' : vis.border
                  }`,
                  boxShadow:
                    isFront || isColored
                      ? vis.glow
                      : 'inset 0 0 10px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Tiny rotary pip track on right edge of rotatable cubes */}
                {isRotatable && (
                  <div className="pointer-events-none absolute right-1 top-1/2 flex -translate-y-1/2 flex-col gap-[2px]">
                    {[0, 1, 2, 3].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className="block rounded-full"
                        style={{
                          width: dotIdx === i ? 3.5 : 2.5,
                          height: dotIdx === i ? 3.5 : 2.5,
                          backgroundColor:
                            dotIdx === i
                              ? vis.tagText
                              : 'rgba(255, 255, 255, 0.22)',
                        }}
                      />
                    ))}
                  </div>
                )}

                <span
                  className={`font-display font-bold tracking-tight leading-none ${fontSize}`}
                  style={{
                    color: vis.text,
                    textShadow: isColored
                      ? `0 0 12px ${vis.puddle}`
                      : '0 1px 2px rgba(0,0,0,0.6)',
                  }}
                >
                  {face.text}
                </span>

                {face.tag && (
                  <span
                    className="mt-1 rounded-full px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wider leading-none"
                    style={{
                      backgroundColor: vis.tagBg,
                      color: vis.tagText,
                    }}
                  >
                    {face.tag}
                  </span>
                )}
              </div>
            );
          })}

          {/* 3D Solid Side Caps */}
          <div
            className="cube-side-cap rounded-[11px]"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
              background: '#131a2c',
              border: `1px solid ${activeVisual.border}`,
            }}
          />
          <div
            className="cube-side-cap rounded-[11px]"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(90deg) translateZ(${W / 2}px)`,
              background: '#182238',
              border: `1px solid ${activeVisual.border}`,
            }}
          />
        </div>
      </div>

      {/* Bottom Peek Strip hinting rotatable drum face below */}
      {isRotatable && nextFace && (
        <div
          className={`pointer-events-none mt-[2px] h-[3px] w-9 rounded-full transition-colors duration-300 ${
            needsAttention ? 'animate-spin-hint' : ''
          }`}
          style={{
            backgroundColor: FACE_VISUALS[nextFace.tense].border,
            opacity: needsAttention ? 0.9 : 0.42,
          }}
        />
      )}
    </div>
  );
};
