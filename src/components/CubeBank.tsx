import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { FACE_VISUALS, POS_META, POS_ORDER } from '../data/levels';
import { CubeDef, LevelDef, PartOfSpeech, PlacedCubeState } from '../types';

interface CubeBankProps {
  level: LevelDef;
  placed: Record<string, PlacedCubeState>;
  selectedCubeId: string | null;
  draggingCubeId: string | null;
  hideHints: boolean;
  onCubePointerDown: (e: React.PointerEvent, cube: CubeDef) => void;
  onReturnPlacedCube: (cubeId: string) => void;
}

export const CubeBank: React.FC<CubeBankProps> = ({
  level,
  placed,
  selectedCubeId,
  draggingCubeId,
  hideHints,
  onCubePointerDown,
  onReturnPlacedCube,
}) => {
  const placedCubeIds = new Set(Object.values(placed).map((p) => p.cubeId));

  // Group level cubes strictly by part of speech
  const grouped: { pos: PartOfSpeech; cubes: CubeDef[] }[] = [];
  for (const pos of POS_ORDER) {
    const items = level.cubes.filter((c) => c.pos === pos);
    if (items.length > 0) {
      grouped.push({ pos, cubes: items });
    }
  }

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#0D111C]/90 p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Кубики по частям речи
          </h2>
          <span className="text-[11px] text-slate-500">
            · перетащи на полочку или нажми
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {grouped.map(({ pos, cubes }) => {
          const meta = POS_META[pos];
          return (
            <div
              key={pos}
              className="flex flex-col rounded-xl border border-white/[0.06] bg-slate-900/55 p-2.5"
            >
              {/* Category Pill Header */}
              <div className="mb-2 flex items-center gap-1.5">
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-md text-[10px] font-bold"
                  style={{
                    backgroundColor: `${meta.dotColor}22`,
                    color: meta.dotColor,
                  }}
                >
                  {meta.symbol}
                </span>
                <span className="truncate text-[11px] font-semibold text-slate-300">
                  {meta.shortRu}
                </span>
              </div>

              {/* Cubes in this Part-of-Speech pile */}
              <div className="flex flex-wrap gap-2">
                {cubes.map((cube) => {
                  const isPlaced = placedCubeIds.has(cube.id);
                  const isSelected = selectedCubeId === cube.id;
                  const isDragging = draggingCubeId === cube.id;
                  const initialFace = cube.faces[cube.initialFaceIndex ?? 0];
                  const vis = FACE_VISUALS[initialFace.tense];
                  const isRotatable = cube.faces.length > 1;

                  if (isPlaced) {
                    return (
                      <button
                        key={cube.id}
                        type="button"
                        onClick={() => onReturnPlacedCube(cube.id)}
                        title="Нажми, чтобы вернуть кубик с полочки"
                        className="group relative flex min-w-[72px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-950/50 px-2.5 py-2 text-slate-500 transition hover:border-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        <span className="font-display text-sm font-semibold line-through opacity-55">
                          {initialFace.text}
                        </span>
                        <span className="mt-0.5 text-[9px] text-slate-500 group-hover:text-slate-300">
                          на полочке
                        </span>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={cube.id}
                      role="button"
                      tabIndex={0}
                      onPointerDown={(e) => onCubePointerDown(e, cube)}
                      className={`relative flex min-w-[74px] flex-1 flex-col items-center justify-center rounded-xl px-2.5 py-2.5 select-none touch-none transition-all duration-150 cursor-grab active:cursor-grabbing ${
                        isDragging
                          ? 'opacity-30 scale-95'
                          : isSelected
                            ? 'scale-[1.04] ring-2 ring-sky-400'
                            : 'hover:-translate-y-0.5 hover:brightness-110 active:scale-95'
                      }`}
                      style={{
                        background: vis.surface,
                        border: `1.5px solid ${vis.border}`,
                        boxShadow: isSelected
                          ? `0 0 22px ${vis.puddle}, 0 6px 14px rgba(0,0,0,0.45)`
                          : `0 4px 0 rgba(0,0,0,0.45), 0 0 12px ${vis.puddle}`,
                      }}
                    >
                      {/* Rotatable 3D indicator */}
                      {isRotatable && (
                        <span
                          className="absolute right-1.5 top-1 text-[9px] opacity-75"
                          style={{ color: vis.tagText }}
                          title="Кубик вращается (4 грани)"
                        >
                          <ArrowUpDown className="h-2.5 w-2.5" />
                        </span>
                      )}

                      <span
                        className="font-display text-[15px] font-bold leading-none"
                        style={{ color: vis.text }}
                      >
                        {initialFace.text}
                      </span>

                      {!hideHints && (
                        <span className="mt-1 max-w-full truncate text-[10px] leading-none text-slate-400">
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
