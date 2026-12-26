import { TENSE_THEMES } from '../data/levels';
import {
  CubeDef,
  CubeFace,
  GrammarAnalysis,
  LevelDef,
  PlacedCubeState,
} from '../types';

export function getActiveFace(cube: CubeDef, rotationSteps: number): CubeFace {
  const len = cube.faces.length;
  const idx = ((rotationSteps % len) + len) % len;
  return cube.faces[idx];
}

export function analyzeShelf(
  level: LevelDef,
  placed: Record<string, PlacedCubeState>
): GrammarAnalysis {
  const cubeMap = new Map(level.cubes.map((c) => [c.id, c]));
  const targetTheme = TENSE_THEMES[level.targetTense];

  const slotFeedback: GrammarAnalysis['slotFeedback'] = {};
  let filledCount = 0;
  let allCorrect = true;
  let tenseMatched = false;

  const words: string[] = [];

  // Locate auxiliary and main verb slots for cross-slot grammar rules (like did + heard!)
  const auxSlot = level.slots.find((s) => s.pos === 'aux');
  const verbSlot = level.slots.find((s) => s.pos === 'verb');
  const tenseSlot = level.slots.find((s) => s.tenseCarrier);

  const auxPlaced = auxSlot ? placed[auxSlot.id] : undefined;
  const auxCube = auxPlaced ? cubeMap.get(auxPlaced.cubeId) : undefined;
  const auxFace =
    auxCube && auxPlaced ? getActiveFace(auxCube, auxPlaced.rotationSteps) : undefined;

  const verbPlaced = verbSlot ? placed[verbSlot.id] : undefined;
  const verbCube = verbPlaced ? cubeMap.get(verbPlaced.cubeId) : undefined;
  const verbFace =
    verbCube && verbPlaced ? getActiveFace(verbCube, verbPlaced.rotationSteps) : undefined;

  if (tenseSlot && placed[tenseSlot.id]) {
    const p = placed[tenseSlot.id];
    const c = cubeMap.get(p.cubeId);
    if (c) {
      const f = getActiveFace(c, p.rotationSteps);
      if (f.tense === level.targetTense) {
        tenseMatched = true;
      }
    }
  }

  // Evaluate each slot individually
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

    const face = getActiveFace(cube, p.rotationSteps);
    words.push(face.text);

    const rightCube = p.cubeId === slot.expectedCubeId;
    const rightFace = face.text === slot.expectedFaceText;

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

  // Check special "Double Tense" rule (e.g., did + heard, will + visited, do + likes)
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
    verbSlot.expectedFaceText === verbCube.faces[0]?.text &&
    verbFace.tense !== 'base'
  ) {
    slotFeedback[verbSlot.id] = { status: 'double-tense' };
    const colorWord =
      level.targetTense === 'past'
        ? 'синий свет прошедшего времени'
        : level.targetTense === 'future'
          ? 'красный свет будущего времени'
          : 'жёлтый свет настоящего времени';

    doubleTenseHint = {
      kind: 'double-tense',
      title: `Время уже взял «${auxFace.text}»!`,
      message: `Вспомогательный глагол «${auxFace.text}» уже забрал ${colorWord} на себя — покрути «${verbFace.text}» обратно в базовую форму «${verbCube.faces[0].text}».`,
      linkedSlots: [auxSlot.id, verbSlot.id],
      highlightSlotId: verbSlot.id,
    };
  }

  const englishPreview =
    words.join(' ') + (filledCount === level.slots.length ? level.punctuation : '');

  // Priority-ordered pedagogical hint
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
    const f = c ? getActiveFace(c, p.rotationSteps) : undefined;

    if (c && f && p.cubeId === tenseSlot.expectedCubeId) {
      if (f.tense !== level.targetTense) {
        hint = {
          kind: 'spin-tense',
          title: `Покрути кубик «${f.text}» вверх или вниз`,
          message: `Фраза сверху светится цветом «${targetTheme.shortRu}». Вращай кубик вертикально, пока он не засветится тем же цветом!`,
          highlightSlotId: tenseSlot.id,
        };
      } else if (f.text !== tenseSlot.expectedFaceText) {
        hint = {
          kind: 'agreement',
          title: `Цвет верный, уточни форму «${f.text}»`,
          message: `Время совпало, но для этого подлежащего нужна грань «${tenseSlot.expectedFaceText}» — проверни кубик ещё на одну грань.`,
          highlightSlotId: tenseSlot.id,
        };
      }
    }
  }

  // If no tense-carrier hint, check other placed cubes that need spinning or word swap
  if (!hint && !allCorrect) {
    // Check if any placed cube just needs spinning (e.g., 'that' -> 'this' or 'saw' -> 'see')
    for (const slot of level.slots) {
      const p = placed[slot.id];
      if (!p) continue;
      if (p.cubeId === slot.expectedCubeId) {
        const cube = cubeMap.get(p.cubeId);
        const face = cube ? getActiveFace(cube, p.rotationSteps) : undefined;
        if (cube && face && face.text !== slot.expectedFaceText) {
          hint = {
            kind: 'spin-tense',
            title: `Покрути кубик «${face.text}»`,
            message: `Кубик на правильной полочке — свайпни его вверх или вниз, чтобы выбрать грань «${slot.expectedFaceText}».`,
            highlightSlotId: slot.id,
          };
          break;
        }
      }
    }
  }

  if (!hint && !allCorrect) {
    // Check wrong-word in a valid POS slot
    for (const slot of level.slots) {
      const p = placed[slot.id];
      if (!p) continue;
      if (p.cubeId !== slot.expectedCubeId) {
        const wrongCube = cubeMap.get(p.cubeId);
        const rightCube = cubeMap.get(slot.expectedCubeId);
        if (wrongCube && rightCube) {
          const face = getActiveFace(wrongCube, p.rotationSteps);
          hint = {
            kind: 'wrong-word',
            title: `По части речи подходит, но смысл другой`,
            message: `«${face.text}» переводится как «${wrongCube.ruHint}». Для этой фразы сюда нужен кубик со смыслом «${rightCube.ruHint}».`,
            highlightSlotId: slot.id,
          };
          break;
        }
      }
    }
  }

  // Positive reinforcement right when tense locks in during building!
  if (!hint && !allCorrect && tenseMatched && auxSlot && verbSlot && placed[auxSlot.id] && placed[verbSlot.id]) {
    const auxF = auxFace?.text;
    const verbF = verbFace?.text;
    if (auxF && verbF && verbFace?.tense === 'base') {
      hint = {
        kind: 'tense-locked',
        title: `Отлично! «${auxF}» держит время, «${verbF}» в базе`,
        message: 'Продолжай заполнять оставшиеся полочки по порядку слов.',
        linkedSlots: [auxSlot.id, verbSlot.id],
      };
    }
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
