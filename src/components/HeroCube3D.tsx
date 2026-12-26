import React, { useRef, useState } from 'react';
import { FACE_VISUALS } from '../data/levels';
import { getActiveFace } from '../engine/grammarAnalyzer';
import { CubeDef, Tense } from '../types';

const FACE_ANGLES = [0, -90, 180, 90];

interface HeroCube3DProps {
  cube: CubeDef;
  rotationSteps: number;
  onRotateSteps: (nextSteps: number) => void;
  targetTense: Tense;
}

/**
 * Large, tilted true-3D physical cube inside the thumb-zone spin arena.
 * Viewed at a natural 3/4 angle (rotateY ~ -14deg) so its machined side wall
 * and glowing neon seams are permanently visible as it tumbles vertically.
 */
export const HeroCube3D: React.FC<HeroCube3DProps> = ({
  cube,
  rotationSteps,
  onRotateSteps,
  targetTense,
}) => {
  const [dragDeltaY, setDragDeltaY] = useState(0);
  const [dragDeltaX, setDragDeltaX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startRef = useRef<{ x: number; y: number } | null>(null);
  const wheelLockRef = useRef(0);

  const W = 178;
  const H = 96;
  const halfDepth = H / 2;

  const activeFace = getActiveFace(cube, rotationSteps);
  const activeVisual = FACE_VISUALS[activeFace.tense];
  const isTargetMatch = activeFace.tense === targetTense;

  const baseAngle = rotationSteps * 90;
  const liveAngleX = isDragging ? baseAngle - dragDeltaY * 1.15 : baseAngle;
  // Subtle physical horizontal sway following thumb while keeping 3/4 solid depth!
  const liveAngleY = isDragging ? -13 + Math.max(-14, Math.min(14, dragDeltaX * 0.14)) : -13;

  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY };
    setDragDeltaY(0);
    setDragDeltaX(0);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !startRef.current) return;
    e.stopPropagation();
    const dy = Math.max(-160, Math.min(160, e.clientY - startRef.current.y));
    const dx = Math.max(-90, Math.min(90, e.clientX - startRef.current.x));
    setDragDeltaY(dy);
    setDragDeltaX(dx);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !startRef.current) return;
    e.stopPropagation();
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    const dy = e.clientY - startRef.current.y;
    startRef.current = null;
    setIsDragging(false);
    setDragDeltaY(0);
    setDragDeltaX(0);

    if (Math.abs(dy) >= 14) {
      const stepsDelta =
        Math.abs(dy) >= 115 ? (dy < 0 ? 2 : -2) : dy < 0 ? 1 : -1;
      onRotateSteps(rotationSteps + stepsDelta);
    } else if (Math.abs(dy) < 8) {
      // Quick tap spins smoothly to the next face
      onRotateSteps(rotationSteps + 1);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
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
      className="relative flex w-full flex-1 flex-col items-center justify-center touch-none cursor-ns-resize py-2"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* Ambient Light Pool Beneath the Floating 3D Cube */}
      <div
        className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full blur-xl transition-all duration-300"
        style={{
          width: W * 1.12,
          height: 28,
          backgroundColor: activeVisual.puddle,
          opacity: isTargetMatch ? 1 : 0.72,
        }}
      />

      {/* 3D Perspective Stage */}
      <div className="cube-scene-hero relative" style={{ width: W, height: H }}>
        <div
          className="cube-body"
          style={{
            width: W,
            height: H,
            transform: `translateZ(-${halfDepth}px) rotateY(${liveAngleY}deg) rotateX(${liveAngleX}deg)`,
            transition: isDragging
              ? 'none'
              : 'transform 360ms cubic-bezier(0.2, 1.24, 0.34, 1)',
          }}
        >
          {renderedFaces.map((face, i) => {
            const vis = FACE_VISUALS[face.tense];
            const isFront = ((rotationSteps % 4) + 4) % 4 === i;
            const isColored =
              face.tense === 'past' ||
              face.tense === 'present' ||
              face.tense === 'future' ||
              face.tense === 'continuous';

            return (
              <div
                key={i}
                className="cube-face rounded-[18px] px-4"
                style={{
                  transform: `rotateX(${FACE_ANGLES[i]}deg) translateZ(${halfDepth}px)`,
                  background: vis.surface,
                  border: `2px solid ${vis.border}`,
                  boxShadow:
                    isFront || isColored
                      ? vis.glow
                      : 'inset 0 0 14px rgba(0,0,0,0.55)',
                }}
              >
                <span
                  className="font-display text-[30px] font-bold tracking-tight leading-none"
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
                    className="mt-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider leading-none"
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

          {/* Left & Right Brushed-Metallic / Illuminated Side Caps */}
          <div
            className="cube-side-cap rounded-[16px]"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
              background: `linear-gradient(180deg, #1b2438 0%, #0d1322 100%)`,
              border: `1.5px solid ${activeVisual.border}`,
              boxShadow: `inset 0 0 18px ${activeVisual.puddle}`,
            }}
          />
          <div
            className="cube-side-cap rounded-[16px]"
            style={{
              width: H,
              height: H,
              left: (W - H) / 2,
              transform: `rotateY(90deg) translateZ(${W / 2}px)`,
              background: `linear-gradient(180deg, #1e293f 0%, #0e1424 100%)`,
              border: `1.5px solid ${activeVisual.border}`,
              boxShadow: `inset 0 0 18px ${activeVisual.puddle}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
