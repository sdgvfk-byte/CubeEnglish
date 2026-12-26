import {
  CubeDef,
  CubeFace,
  GrammarAnalysis,
  LevelDef,
  PlacedCubeState,
  Tense,
  TenseLevel,
} from '../types';

export function tenseLevelToAxis(level: TenseLevel): Tense {
  if (level === 1) return 'future';
  if (level === -1) return 'past';
  return 'present';
}

export function axisToTenseLevel(tense: Tense): TenseLevel {
  if (tense === 'future') return 1;
  if (tense === 'past') return -1;
  return 0;
}

export function getFormsAtLevel(cube: CubeDef, level: TenseLevel): CubeFace[] {
  const axis = tenseLevelToAxis(level);
  return cube.matrix[axis] ?? [];
}

export function hasVerticalAxis(cube: CubeDef): boolean {
  return Boolean(cube.matrix.past?.length || cube.matrix.future?.length);
}

export function isCubeRotatable(cube: CubeDef): boolean {
  return hasVerticalAxis(cube) || cube.matrix.present.length > 1;
}

export function getDefaultFace(cube: CubeDef): CubeFace {
  return cube.matrix.present[0];
}

export function getActiveFace(
  cube: CubeDef,
  state: Pick<PlacedCubeState, 'tenseLevel' | 'formIndex'>
): CubeFace {
  const forms = getFormsAtLevel(cube, state.tenseLevel);
  if (forms.length === 0) return cube.matrix.present[0];
  const clamped = Math.max(0, Math.min(forms.length - 1, state.formIndex));
  return forms[clamped];
}

export function canStepVertical(
  cube: CubeDef,
  currentLevel: TenseLevel,
  delta: -1 | 1
): boolean {
  const next = (currentLevel + delta) as number;
  if (next < -1 || next > 1) return false;
  return getFormsAtLevel(cube, next as TenseLevel).length > 0;
}

export function canStepHorizontal(
  cube: CubeDef,
  currentLevel: TenseLevel,
  formIndex: number,
  delta: -1 | 1
): boolean {
  const forms = getFormsAtLevel(cube, currentLevel);
  const next = formIndex + delta;
  return next >= 0 && next < forms.length;
}

export function analyzeShelf(
  level: LevelDef,
  placed: Record<string, PlacedCubeState>
): GrammarAnalysis {
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const targetLevel = axisToTenseLevel(level.targetTense);

  const slotFeedback: GrammarAnalysis['slotFeedback'] = {};
  let filledCount = 0;
  let allCorrect = true;
  let tenseMatched = false;

  const words: string[] = [];

  const auxSlot = level.slots.find((s) => s.pos === 'aux');
  const verbSlot = level.slots.find((s) => s.pos === 'verb');
  const tenseSlot = level.slots.find((s) => s.tenseCarrier);

  const auxPlaced = auxSlot ? placed[auxSlot.id] : undefined;
  const auxCube = auxPlaced ? cubeMap.get(auxPlaced.cubeId) : undefined;
  const auxFace = auxCube && auxPlaced ? getActiveFace(auxCube, auxPlaced) : undefined;

  const verbPlaced = verbSlot ? placed[verbSlot.id] : undefined;
  const verbCube = verbPlaced ? cubeMap.get(verbPlaced.cubeId) : undefined;
  const verbFace = verbCube && verbPlaced ? getActiveFace(verbCube, verbPlaced) : undefined;

  if (tenseSlot && placed[tenseSlot.id]) {
    const p = placed[tenseSlot.id];
    const c = cubeMap.get(p.cubeId);
    if (c) {
      const f = getActiveFace(c, p);
      if (f.tense === level.targetTense) {
        tenseMatched = true;
      }
    }
  }

  for (const slot of level.slots) {
    const p = placed[slot.id];
    if (!p) {
      slotFeedback[slot.id] = { status: 'empty' };
      allCorrect = false;
      words.push('___');
      continue;
    }

    filledCount += 1;
    const cube = cubeMap.get(p.cubeId);
    if (!cube) {
      slotFeedback[slot.id] = { status: 'empty' };
      allCorrect = false;
      words.push('___');
      continue;
    }

    const face = getActiveFace(cube, p);
    const displayWord =
      words.length === 0
        ? face.text.charAt(0).toUpperCase() + face.text.slice(1)
        : face.text;
    words.push(displayWord);

    const rightCube = p.cubeId === slot.expectedCubeId;
    const rightFace = face.text.toLowerCase() === slot.expectedFaceText.toLowerCase();

    if (rightCube && rightFace) {
      slotFeedback[slot.id] = { status: 'correct' };
    } else if (rightCube && !rightFace) {
      slotFeedback[slot.id] = { status: 'spin-needed' };
      allCorrect = false;
    } else {
      slotFeedback[slot.id] = { status: 'wrong-word' };
      allCorrect = false;
    }
  }

  // Detect Double-Tense trap (e.g., did + heard, will + visited, does + likes)
  let doubleTenseHint: GrammarAnalysis['hint'] = null;
  if (
    auxSlot &&
    verbSlot &&
    auxPlaced &&
    verbPlaced &&
    auxCube &&
    verbCube &&
    auxFace &&
    verbFace &&
    auxPlaced.cubeId === auxSlot.expectedCubeId &&
    auxFace.tense === level.targetTense &&
    verbSlot.expectedFaceText === verbCube.matrix.present[0]?.text &&
    verbFace.tense !== 'base'
  ) {
    slotFeedback[verbSlot.id] = { status: 'double-tense' };
    const colorWord =
      level.targetTense === 'past'
        ? 'синий цвет прошедшего времени'
        : level.targetTense === 'future'
          ? 'красный цвет будущего времени'
          : 'жёлтый цвет настоящего времени';

    const returnDir =
      verbPlaced.tenseLevel === -1
        ? 'проведи сверху вниз ↓'
        : verbPlaced.tenseLevel === 1
          ? 'проведи снизу вверх ↑'
          : 'прокрути влево ←';

    doubleTenseHint = {
      kind: 'double-tense',
      title: `Время уже взял «${auxFace.text}»`,
      message: `Помощник забрал ${colorWord} — ${returnDir} «${verbFace.text}» обратно в базу «${verbCube.matrix.present[0].text}».`,
      linkedSlots: [auxSlot.id, verbSlot.id],
      highlightSlotId: verbSlot.id,
    };
  }

  const englishPreview =
    words.join(' ') + (filledCount === level.slots.length ? level.punctuation : '');

  let hint: GrammarAnalysis['hint'] = null;

  if (allCorrect) {
    hint = {
      kind: 'solved',
      title: 'Идеально! Цвет и порядок слов совпали',
      message: level.explanation,
    };
  } else if (doubleTenseHint) {
    hint = doubleTenseHint;
  } else if (tenseSlot && placed[tenseSlot.id]) {
    const p = placed[tenseSlot.id];
    const c = cubeMap.get(p.cubeId);
    const f = c ? getActiveFace(c, p) : undefined;

    if (
      c &&
      f &&
      p.cubeId === tenseSlot.expectedCubeId &&
      f.text.toLowerCase() !== tenseSlot.expectedFaceText.toLowerCase()
    ) {
      if (p.tenseLevel !== targetLevel) {
        // Real physical cube: Past (-1) is on BOTTOM face (swipe bottom-to-top ↑),
        // Future (+1) is on TOP face (swipe top-to-bottom ↓)!
        const swipeDir = targetLevel < p.tenseLevel ? 'снизу вверх ↑' : 'сверху вниз ↓';
        const dirText =
          targetLevel < p.tenseLevel
            ? 'снизу вверх ↑ (нижняя синяя грань 🔵)'
            : targetLevel > p.tenseLevel
              ? 'сверху вниз ↓ (верхняя красная грань 🔴)'
              : 'в центр (настоящее 🟡)';
        hint = {
          kind: 'spin-tense',
          title: `Прокрути «${f.text}» ${swipeDir}`,
          message: `Проведи пальцем ${dirText}, пока цвет не совпадёт с фразой сверху.`,
          highlightSlotId: tenseSlot.id,
        };
      } else {
        // Right time layer! Need horizontal spin left/right for exact form!
        hint = {
          kind: 'agreement',
          title: `Время верное — покрути «${f.text}» влево-вправо ← →`,
          message: `Внутри этого времени выбери форму «${tenseSlot.expectedFaceText}».`,
          highlightSlotId: tenseSlot.id,
        };
      }
    }
  }

  // Check other placed cubes needing spin (with exact physical direction hints!)
  if (!hint && !allCorrect) {
    for (const slot of level.slots) {
      const p = placed[slot.id];
      if (!p || p.cubeId !== slot.expectedCubeId) continue;
      const cube = cubeMap.get(p.cubeId);
      if (!cube) continue;
      const face = getActiveFace(cube, p);
      if (face.text.toLowerCase() !== slot.expectedFaceText.toLowerCase()) {
        // Locate which vertical layer holds the expected face
        let expectedLevel: TenseLevel = 0;
        for (const lvl of [-1, 0, 1] as TenseLevel[]) {
          if (
            getFormsAtLevel(cube, lvl).some(
              (x) => x.text.toLowerCase() === slot.expectedFaceText.toLowerCase()
            )
          ) {
            expectedLevel = lvl;
            break;
          }
        }
        const dirHint =
          expectedLevel === p.tenseLevel
            ? 'влево-вправо ← →'
            : expectedLevel < p.tenseLevel
              ? 'снизу вверх ↑ (в прошлое)'
              : 'сверху вниз ↓ (в будущее)';
        hint = {
          kind: 'spin-tense',
          title: `Покрути «${face.text}» ${dirHint}`,
          message: `Выбери грань «${slot.expectedFaceText}» на этом кубике.`,
          highlightSlotId: slot.id,
        };
        break;
      }
    }
  }

  // Check wrong-word in valid POS slot
  if (!hint && !allCorrect) {
    for (const slot of level.slots) {
      const p = placed[slot.id];
      if (!p || p.cubeId === slot.expectedCubeId) continue;
      const wrongCube = cubeMap.get(p.cubeId);
      const rightCube = cubeMap.get(slot.expectedCubeId);
      if (wrongCube && rightCube) {
        const face = getActiveFace(wrongCube, p);
        hint = {
          kind: 'wrong-word',
          title: `Другой смысл`,
          message: `«${face.text}» — это «${wrongCube.ruHint}». Сюда нужен кубик «${rightCube.ruHint}».`,
          highlightSlotId: slot.id,
        };
        break;
      }
    }
  }

  // Positive reinforcement when auxiliary + base verb lock in harmony
  if (
    !hint &&
    !allCorrect &&
    tenseMatched &&
    auxSlot &&
    verbSlot &&
    placed[auxSlot.id] &&
    placed[verbSlot.id] &&
    auxFace &&
    verbFace &&
    verbFace.tense === 'base'
  ) {
    hint = {
      kind: 'tense-locked',
      title: `«${auxFace.text}» держит время, «${verbFace.text}» в базе`,
      message: 'Заполни оставшиеся полочки по порядку слов.',
      linkedSlots: [auxSlot.id, verbSlot.id],
    };
  }

  return {
    isSolved: allCorrect,
    tenseMatched,
    filledCount,
    totalSlots: level.slots.length,
    englishPreview,
    hint,
    slotFeedback,
  };
}
