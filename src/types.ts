export type Tense = 'past' | 'present' | 'future';

export type FaceTense = Tense | 'base' | 'continuous' | 'neutral';

/** Vertical time axis on a 3D cube: -1 = Past (down), 0 = Present/Base (center), +1 = Future (up) */
export type TenseLevel = -1 | 0 | 1;

export type PartOfSpeech =
  | 'aux'
  | 'wh'
  | 'pronoun'
  | 'verb'
  | 'preposition'
  | 'determiner'
  | 'numeral'
  | 'noun'
  | 'adverb';

export interface CubeFace {
  text: string;
  tense: FaceTense;
  tag?: string;
  hint?: string;
}

/**
 * 2-Axis spatial matrix for a 3D cube:
 * - Vertical (Up/Down): switches time layer (future +1 / present 0 / past -1), strictly bounded.
 * - Horizontal (Left/Right): switches forms inside the active time layer.
 */
export interface CubeMatrix {
  future?: CubeFace[];
  present: CubeFace[];
  past?: CubeFace[];
}

export interface CubeDef {
  id: string;
  pos: PartOfSpeech;
  ruHint: string;
  matrix: CubeMatrix;
}

export interface SlotDef {
  id: string;
  pos: PartOfSpeech;
  label: string;
  shortLabel: string;
  expectedCubeId: string;
  expectedFaceText: string;
  tenseCarrier?: boolean;
}

export interface WordOrderPoint {
  step: string;
  rule: string;
}

export interface LevelDef {
  id: string;
  number: number;
  ruPhrase: string;
  targetTense: Tense;
  tenseId:
    | 'past_simple'
    | 'past_continuous'
    | 'past_perfect'
    | 'past_perfect_continuous'
    | 'present_simple'
    | 'present_continuous'
    | 'present_perfect'
    | 'present_perfect_continuous'
    | 'future_simple'
    | 'future_continuous'
    | 'future_perfect'
    | 'future_perfect_continuous';
  tenseNameEn: string;
  tenseNameRu: string;
  sentenceType: 'question' | 'statement';
  punctuation: '?' | '.';
  slots: SlotDef[];
  cubes: CubeDef[];
  explanation: string;
  wordOrderFormula: string;
  wordOrderLogic: WordOrderPoint[];
}

export interface PlacedCubeState {
  cubeId: string;
  tenseLevel: TenseLevel;
  formIndex: number;
}

export type GrammarHintKind =
  | 'solved'
  | 'double-tense'
  | 'spin-tense'
  | 'agreement'
  | 'wrong-word'
  | 'tense-locked'
  | 'info';

export interface GrammarAnalysis {
  isSolved: boolean;
  tenseMatched: boolean;
  filledCount: number;
  totalSlots: number;
  englishPreview: string;
  hint: {
    kind: GrammarHintKind;
    title: string;
    message: string;
    linkedSlots?: [string, string];
    highlightSlotId?: string;
  } | null;
  slotFeedback: Record<
    string,
    {
      status: 'empty' | 'correct' | 'spin-needed' | 'double-tense' | 'wrong-word' | 'placed';
    }
  >;
}
